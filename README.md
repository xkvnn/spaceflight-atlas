# Spaceflight Atlas

Website Astro, TypeScript và SVG để xem đường bay của các nhiệm vụ không gian bằng tiếng Anh và tiếng Việt.

## Chạy bản dựng có sẵn

Từ thư mục chứa `dist/`, chạy `npx serve dist` rồi mở địa chỉ mà lệnh in ra. Các trang và các tệp dữ liệu được phục vụ tĩnh, nên cũng có thể đặt `dist/` ở gốc của một dịch vụ hosting tĩnh.

## Phát triển

Yêu cầu Node.js 24 trở lên.

```sh
npm ci
npm run dev
npm test
npm run build
```

`/en/` và `/vi/` mở danh sách nhiệm vụ. Mỗi nhiệm vụ có URL riêng dưới tiền tố ngôn ngữ, ví dụ `/vi/europa-clipper/`. Các liên kết đổi ngôn ngữ trong trình xem giữ nhiệm vụ, mốc, góc nhìn và thời điểm. Nhãn tốc độ đi cùng tàu trong hoạt ảnh và có thể bật hoặc tắt. Tùy chọn được lưu theo trình duyệt.

## Dữ liệu

`public/data/` chứa các mẫu xuất sẵn từ JPL Horizons. Trình duyệt đọc các tệp này từ website. `npm run data` tải lại tất cả nhiệm vụ hoặc dùng `npm run data -- europa-clipper` để tải một nhiệm vụ. Sau khi tải lại, kiểm tra mô tả nguồn và mốc dự báo trong `src/catalog.mjs` và `src/content.ts` trước khi xuất bản.

Khi thêm nhiệm vụ, thêm cấu hình nguồn, khoảng thời gian và các mốc vào `src/catalog.mjs`, thêm nội dung cả hai ngôn ngữ vào `src/content.ts`, rồi chạy lệnh dữ liệu cho nhiệm vụ đó. Các trang và trình xem được dùng chung.

Các vị trí dùng đơn vị km trong hệ hoàng đạo J2000 và đồng hồ UTC. Tốc độ dùng km/s, nội suy từ độ lớn vectơ vận tốc JPL tại các mốc lấy mẫu. Tổng quan lấy Mặt Trời làm tâm. Đường quỹ đạo hành tinh và các chấm di chuyển dùng cùng mẫu JPL trong khoảng thời gian của nhiệm vụ. Cảnh bay sượt lấy hành tinh làm tâm và hiển thị hai tốc độ, một so với hành tinh và một so với Mặt Trời, tại cùng thời điểm. Quỹ đạo Voyager giai đoạn đầu là xấp xỉ theo JPL. Mốc bay sượt Trái Đất của Clipper đã được NASA xác nhận, trong khi bản quỹ đạo đang hiển thị ở mốc đó là dự báo trước sự kiện.
