# Chạy chatbot AI trên máy của quán

Mô hình AI chạy trên máy của bạn (qua Ollama). Khách chỉ mở website và nhận câu trả lời, không tải gì cả.

```
Khách (trình duyệt) ──► server.js (máy bạn) ──► Ollama + mô hình (máy bạn)
```

## 1. Cài Ollama và tải mô hình (làm một lần)
1. Cài Ollama từ ollama.com, mở ứng dụng (hoặc chạy `ollama serve`).
2. Tải mô hình, ví dụ: `ollama pull qwen3.5:4b`
3. Kiểm tra tên chính xác bằng `ollama list` (tên này sẽ dùng ở bước 2).

Dung lượng tải: qwen3.5:4b ≈ 4,0 GB (theo ollama.com/library/qwen3.5:4b). Các mô hình khác để tham khảo (theo needtoknowit.com.au, nên tự kiểm tra bằng `ollama list`):
qwen2.5:3b ≈ 1,9 GB · gemma3:4b ≈ 3,4 GB · qwen2.5:7b ≈ 4,7 GB · llama3.1:8b ≈ 4,9 GB.
RAM/VRAM khi chạy cao hơn dung lượng tải. Chất lượng tiếng Việt: chưa kiểm chứng, hãy tự hỏi thử.

## 2. Chạy server cầu nối
Cần Node.js 18 trở lên. Để `server.js`, `index.html`, `chatbot.html` trong cùng một thư mục, rồi chạy:

- macOS / Linux: `OLLAMA_MODEL=qwen3.5:4b node server.js`
- Windows (PowerShell): `$env:OLLAMA_MODEL="qwen3.5:4b"; node server.js`

Mở http://localhost:3000. Dòng log "Ollama sẵn sàng." nghĩa là kết nối thành công.

| Biến môi trường | Ý nghĩa | Mặc định |
|---|---|---|
| OLLAMA_MODEL | tên mô hình trong `ollama list` | qwen3.5:4b |
| KEEP_ALIVE | thời gian giữ mô hình trong bộ nhớ (vd 30m, 2h, 24h) | 24h |
| WARMUP | đặt `0` để không nạp sẵn mô hình khi khởi động | bật |
| THINK_OFF | đặt `0` để bật lại chế độ "suy nghĩ" của mô hình thinking (mặc định tắt cho nhanh) | tắt |
| PORT / HOST | cổng / địa chỉ lắng nghe (HOST=0.0.0.0 để cả mạng LAN truy cập) | 3000 / 127.0.0.1 |
| MAX_CONCURRENT | số khách được trả lời cùng lúc | 2 |
| RATE_PER_MIN | số tin nhắn tối đa mỗi người mỗi phút | 15 |
| MAX_TOKENS | độ dài tối đa mỗi câu trả lời | 300 |
| TRUST_PROXY=1 | bật khi chạy sau tunnel/nginx để nhận đúng IP khách | tắt |
| CORS_ORIGIN | chỉ cần khi trang web đặt ở địa chỉ khác server này | trống |

## 3. Cho khách ngoài mạng truy cập bằng Cloudflare Tunnel

Máy bạn phải bật, Ollama và server.js phải đang chạy. **Luôn đặt `TRUST_PROXY=1`** khi chạy sau tunnel, nếu không mọi khách bị tính chung một giới hạn tần suất.
Tài liệu: https://developers.cloudflare.com/tunnel/get-started/

### Cách A – Thử nhanh (không cần tài khoản, không cần tên miền)
1. Cài `cloudflared`: macOS `brew install cloudflared`; Windows tải bản MSI ở trang GitHub releases của cloudflared; Linux xem https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/
2. Chạy server (cửa sổ 1) với `TRUST_PROXY=1` (xem mục 2).
3. Mở cửa sổ 2, chạy: `cloudflared tunnel --url http://localhost:3000`
4. Trong cửa sổ 2 sẽ hiện một link dạng `https://xxxx.trycloudflare.com`. Mở link đó trên điện thoại (tắt Wi-Fi, dùng 4G) để thử.
Trên Windows có thể bấm đúp `start-windows.bat` để làm bước 2–3 (chưa kiểm thử).

Hạn chế theo tài liệu Cloudflare: chỉ dùng để thử nghiệm, không cam kết hoạt động liên tục, link đổi mỗi lần chạy, và ai có link đều vào được.

### Cách B – Dùng lâu dài (cần tên miền đã thêm vào Cloudflare)
1. Vào https://dash.cloudflare.com → Networking → Tunnels → Create a tunnel → đặt tên → chọn hệ điều hành.
2. Sao chép lệnh cài connector mà trang hiển thị và chạy trong terminal trên máy bạn; chờ báo kết nối.
3. Vào tunnel vừa tạo → tab Routes → Add route → Published application: nhập subdomain (ví dụ `cafe`), chọn tên miền, ở Service URL nhập `http://localhost:3000`.
4. Kiểm tra tunnel hiện trạng thái Healthy rồi mở `https://cafe.tenmiencuaban.com`.
Link cố định, nhưng máy bạn vẫn phải bật. Nếu máy tắt, trang web cũng không truy cập được (vì trang đang được server.js trên máy bạn phục vụ).

Nếu câu trả lời hiện ra cả khối cùng lúc thay vì từng chữ thì vẫn dùng được; mình chưa thử việc tunnel có gom dữ liệu hay không.

## 4. Lưu ý an toàn
- Đừng mở trực tiếp cổng 11434 của Ollama ra Internet. Chỉ để server.js nói chuyện với nó.
- Server đã giới hạn độ dài tin nhắn, số lượt hỏi mỗi phút và số người dùng cùng lúc, nhưng đây là máy nhà, không phải hệ thống chịu tải lớn.
- Thực đơn/giá/giờ mở cửa đang có 3 bản sao (index.html, chatbot.html, server.js): đổi thực đơn phải sửa cả ba.
- Chatbot không có dữ liệu về caffeine/dị ứng/thành phần, nó được dặn nói "không biết" và nhờ hỏi nhân viên.

## 5. Muốn có link cố định
Quick tunnel (trycloudflare.com) đổi link mỗi lần chạy. Các hướng đi:
- **Cloudflare Tunnel có tên miền riêng (Cách B ở mục 3):** link cố định theo tên miền của bạn. Cần một tên miền đã thêm vào Cloudflare. Cloudflare Registrar bán tên miền như .com (có trong https://www.cloudflare.com/tld-policies) nhưng trang này không liệt kê .vn / .com.vn, nên nếu muốn đuôi .vn hãy hỏi nhà đăng ký .vn xem có đổi nameserver sang Cloudflare được không. Giá tên miền: tự kiểm tra tại nhà đăng ký, mình chưa tra.
- **ngrok gói miễn phí:** có 1 domain cố định dạng `ten.ngrok-free.app`, nhưng theo https://ngrok.com/docs/pricing-limits/free-plan-limits khách mở bằng trình duyệt sẽ thấy trang cảnh báo của ngrok trước, và giới hạn 1 GB dữ liệu / 20.000 yêu cầu mỗi tháng. Không hợp để khách thật dùng.
- **Chạy cloudflared như một dịch vụ** để tự bật khi mở máy: xem https://developers.cloudflare.com/tunnel/advanced/local-management/as-a-service/windows/
Dù chọn cách nào, máy bạn vẫn phải bật thì chatbot mới chạy.

## 6. Nếu chatbot trả lời chậm
1. Mở http://localhost:3000 trên chính máy bạn và hỏi thử. Nếu cũng chậm thì nguyên nhân là mô hình/máy, không phải tunnel.
2. Xem cửa sổ "Server chatbot": mỗi câu hỏi có dòng "chữ đầu tiên sau ...s" và "... token/giây". Số token/giây càng thấp thì càng chậm.
3. Chạy `ollama ps` khi đang hỏi và xem cột PROCESSOR: nếu ghi CPU thay vì GPU thì mô hình đang chạy bằng CPU nên chậm.
4. Mô hình nhỏ hơn: qwen3.5:0.8b (khoảng 1,2–1,3 GB) nhanh hơn nhưng tiếng Việt có thể kém hơn, hãy tự thử. Đặt tên mô hình mới trong OLLAMA_MODEL.
5. Giảm MAX_TOKENS (ví dụ 150) để câu trả lời ngắn hơn.


## 7. Sách và dữ liệu của quán (shop-data.js)

- Thực đơn, **danh sách sách** và thông tin quán nằm trong file `shop-data.js` (để cùng thư mục với `server.js` và `chatbot.html`). Trợ lý nhanh và AI cùng đọc file này.
- Danh sách sách hiện là **dữ liệu mẫu**. Hãy sửa thành sách thật của quán. Mỗi sách có `tags` (thể loại) để trợ lý nhanh tìm đúng, xem chú thích cuối file.
- Sửa `shop-data.js` xong: tải lại trang chatbot; server tự đọc lại file ở lần hỏi AI tiếp theo.
- `index.html` vẫn có bản thực đơn riêng, đổi món thì sửa thêm ở đó.
- Chatbot không biết sách nào đang còn, cho mượn hay bán, nên luôn nhắc khách hỏi nhân viên.
