# VietA11y Radar — Starter

Phiên bản đầu của công cụ tự động kiểm tra lỗi accessibility trên website, chụp màn hình và khoanh đỏ phần tử đầu tiên bị lỗi.

## Chức năng hiện có

- Nhập URL của một website công khai.
- Mở website bằng trình duyệt Chromium tự động.
- Kiểm tra accessibility bằng axe-core.
- Chấm điểm và phân loại mức độ lỗi.
- Hiển thị selector và HTML của phần tử bị lỗi.
- Chụp toàn bộ trang, khoanh đỏ lỗi đầu tiên.
- Chặn URL nội bộ cơ bản để giảm rủi ro SSRF.

## Yêu cầu

- Node.js 20 trở lên.
- npm.

Kiểm tra phiên bản bằng:

```bash
node -v
npm -v
```

## Cài đặt và chạy

Mở terminal tại thư mục dự án rồi chạy lần lượt:

```bash
npm install
npx playwright install chromium
npm start
```

Mở trình duyệt tại <http://localhost:3000>.

## Các file nên đọc theo thứ tự

1. `public/index.html`: giao diện nhập URL và hiển thị kết quả.
2. `public/app.js`: gửi yêu cầu quét và đưa kết quả lên giao diện.
3. `server.js`: mở website, chạy axe-core và chụp màn hình.
4. `public/styles.css`: định dạng giao diện.

## Hạn chế của phiên bản đầu

- Chỉ kiểm tra các lỗi accessibility mà axe-core có thể phát hiện tự động.
- Chỉ khoanh đỏ phần tử thuộc lỗi đầu tiên.
- Chưa lưu lịch sử vào database.
- Không thể kết luận website hoàn toàn đạt chuẩn chỉ từ kiểm tra tự động.
- Chỉ nên quét website bạn sở hữu hoặc được phép kiểm tra.

## Gợi ý phát triển tiếp

- Khoanh nhiều lỗi và tạo ảnh riêng cho từng lỗi.
- Viết phần giải thích lỗi bằng tiếng Việt.
- Lưu lịch sử bằng SQLite hoặc PostgreSQL.
- So sánh điểm trước và sau khi sửa.
- Thêm đăng nhập và dashboard.
- Viết test và thiết lập GitHub Actions.

## Đưa lên GitHub

Sau khi chạy thử thành công:

```bash
git init
git add .
git commit -m "feat: create VietA11y scanner MVP"
```

Sau đó tạo repository trống trên GitHub và làm theo lệnh GitHub hiển thị để thêm remote và push.

## Lưu ý bảo mật

Đây là dự án học tập. Trước khi triển khai công khai, cần bổ sung rate limiting, giới hạn chuyển hướng, kiểm tra lại IP sau redirect, sandbox trình duyệt và cơ chế xóa ảnh cũ.
