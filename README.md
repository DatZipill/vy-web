# Thư gửi eiuu

Trang web tĩnh có hình phong bì dấu sáp trái tim trên nền bầu trời pháo hoa đêm giao thừa. Chạm vào bức thư để mở và đọc nội dung thư, chạm lên bầu trời để bắn thêm pháo hoa.

## Các file chính

- `index.html`: Nội dung trang web và bức thư
- `style.css`: Giao diện phong bì 3D, giấy thư và responsive cho điện thoại/máy tính
- `script.js`: Hiệu ứng mở/gấp thư, hạt trái tim và pháo hoa trên canvas
- `.nojekyll`: Giúp GitHub Pages phục vụ thẳng file tĩnh

## Cách đưa lên GitHub Pages

1. Tạo một repository mới trên GitHub (ví dụ: `thu-gui-eiuu`), để chế độ **Public** (nếu dùng gói GitHub miễn phí).
2. Tải các file trong thư mục này lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Thêm trang web bức thư năm mới"
   git branch -M main
   git remote add origin https://github.com/<ten-github>/<ten-repo>.git
   git push -u origin main
   ```
   *(Hoặc upload trực tiếp các file trên giao diện GitHub qua nút **Add file → Upload files**.)*
3. Vào repository trên GitHub → mở **Settings** → chọn **Pages** ở menu bên trái.
4. Ở mục **Build and deployment**:
   - **Source**: chọn **Deploy from a branch**
   - **Branch**: chọn **main**, thư mục **`/ (root)`** → bấm **Save**.
5. Chờ khoảng 1–2 phút rồi tải lại trang Settings → Pages, GitHub sẽ hiện đường link `https://<ten-github>.github.io/<ten-repo>/` để bạn gửi cho eiuu.

## Xem thử trên máy

Mở trực tiếp file `index.html` bằng trình duyệt.
