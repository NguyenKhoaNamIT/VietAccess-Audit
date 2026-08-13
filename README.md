# VietA11y Radar — Starter

Công cụ tự động kiểm tra lỗi accessibility trên website, chụp màn hình và khoanh đỏ phần tử đầu tiên bị lỗi.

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
