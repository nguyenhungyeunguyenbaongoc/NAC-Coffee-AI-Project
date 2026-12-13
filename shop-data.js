/*
 * shop-data.js – DỮ LIỆU CỦA QUÁN, dùng chung cho trợ lý nhanh (chatbot.html) và AI (server.js).
 * Bạn chỉ cần sửa file này để đổi thực đơn, danh sách sách và thông tin quán.
 * Sửa xong: tải lại trang chatbot là trợ lý nhanh đã cập nhật; server.js tự đọc lại file này ở lần hỏi AI tiếp theo (không cần khởi động lại).
 *
 * ⚠️ TẤT CẢ DỮ LIỆU DƯỚI ĐÂY LÀ DỮ LIỆU MẪU:
 *   - Thực đơn và giá: theo ảnh menu NẤC bạn gửi (mình đọc từ ảnh, hãy kiểm tra lại từng món và giá).
 *   - Danh sách sách: mình chọn vài đầu sách nổi tiếng để minh họa. Mình KHÔNG biết quán bạn thật sự có sách nào,
 *     nên hãy thay bằng danh sách sách thật của quán. Chỉ ghi những thông tin bạn chắc chắn đúng.
 *   - Thông tin liên hệ, giờ mở cửa: sao chép từ index.html gốc.
 *
 * Cách ghi:
 *   n = [tên tiếng Việt, tên tiếng Anh]      d = [mô tả tiếng Việt, mô tả tiếng Anh]
 *   tags = nhãn dùng để trợ lý nhanh tìm đúng món/sách (xem danh sách nhãn ở cuối file). Nhãn do mình gán dựa trên tên và mô tả,
 *          bạn hãy chỉnh lại cho đúng thực tế (ví dụ món nào thật sự có nóng thì thêm 'hot').
 *   pop = 1 nghĩa là món/sách được ưu tiên khi khách chỉ nói "gợi ý giúp mình".
 */
(function (root) {
  var SHOP = {

    /* ============ THỰC ĐƠN NẤC Coffee (theo ảnh menu bạn gửi) ============ */
    /* c = nhóm (xem CATS) · s = [[tên size, giá VNĐ], ...]. Ảnh ghi giá bằng nghìn đồng nên đã nhân 1.000.
       Size: S = 350ml, M = 500ml, L = 700ml. Món có size '' hoặc ghi chú như 50gr/cái chỉ có một mức giá.
       e = biểu tượng emoji (do mình chọn)   star = món có ngôi sao trong menu
       Phần "d" tiếng Anh và tags là do mình tự viết/đoán từ tên món, hãy chỉnh lại cho đúng thực tế. */
    CATS: [
      { id: "cafe", n: ["Cà phê Việt", "Vietnamese coffee"] },
      { id: "coldbrew", n: ["Cold Brew", "Cold Brew"] },
      { id: "signature", n: ["Signature", "Signature"] },
      { id: "soft", n: ["Giải khát", "Refreshers"] },
      { id: "tea", n: ["Trà Việt", "Vietnamese tea"] },
      { id: "matcha", n: ["Matcha", "Matcha"] },
      { id: "holicha", n: ["Holicha", "Holicha"] },
      { id: "crushed", n: ["Siêu đá dầm", "Crushed-ice drinks"] },
      { id: "breakfast", n: ["Ăn sáng", "Breakfast"] },
      { id: "snack", n: ["Ăn vặt", "Snacks"] }
    ],
    MENU: [
      { id: 1, c: "cafe", n: ["Cà phê phin đen (nóng/đá)", "Black phin coffee (hot/iced)"], d: ["Cà phê 1500m từ vùng Lâm Đồng, rang xay nguyên hạt.", "Coffee grown at 1,500 m in Lâm Đồng, roasted and ground from whole beans."], s: [["S", 25000], ["M", 35000]], e: "☕", tags: ["cf", "strong", "hot", "cold", "phin"] },
      { id: 2, c: "cafe", n: ["Cà phê phin sữa (nóng/đá)", "Phin coffee with milk (hot/iced)"], d: ["Cà phê phin với sữa.", "Phin-brewed coffee with milk."], s: [["S", 30000], ["M", 40000]], e: "🧊", tags: ["cf", "sweet", "milk", "hot", "cold", "phin", "mild"], pop: 1 },
      { id: 3, c: "cafe", n: ["Cà phê cốt dừa", "Coconut coffee"], d: ["Cà phê cốt dừa.", "Coffee with coconut cream."], s: [["S", 40000], ["M", 50000]], e: "🥥", tags: ["cf", "coconut", "sweet", "milk"] },
      { id: 4, c: "cafe", n: ["Bạc xỉu (nóng/đá)", "Bạc xỉu – milk-forward coffee (hot/iced)"], d: ["Nhiều sữa, ít cà phê.", "Mostly milk with a little coffee."], s: [["S", 30000], ["M", 35000]], e: "🥛", tags: ["cf", "sweet", "milk", "hot", "cold", "mild"], pop: 1 },
      { id: 5, c: "cafe", n: ["Espresso (nóng/đá)", "Espresso (hot/iced)"], d: ["Espresso đậm vị.", "Bold espresso."], s: [["S", 30000], ["M", 40000]], e: "☕", tags: ["cf", "strong", "hot", "cold"] },
      { id: 6, c: "cafe", n: ["Latte/Americano (nóng/đá)", "Latte / Americano (hot/iced)"], d: ["Chọn Latte hoặc Americano.", "Choose Latte or Americano."], s: [["S", 35000], ["M", 40000]], e: "☕", tags: ["cf", "hot", "cold"] },
      { id: 7, c: "cafe", n: ["Latte sữa muối", "Salted-milk latte"], d: ["Latte với sữa muối.", "Latte with salted milk."], s: [["S", 40000], ["M", 45000]], e: "☕", tags: ["cf", "milk", "salty"] },
      { id: 8, c: "coldbrew", n: ["Cold Brew mật ong", "Honey Cold Brew"], d: ["Cold Brew với mật ong hoa cà phê.", "Cold Brew with coffee-blossom honey."], s: [["M", 40000], ["L", 50000]], e: "🥤", tags: ["cf", "cold", "sweet", "mild"] },
      { id: 9, c: "coldbrew", n: ["Cold Brew sữa tươi", "Cold Brew with fresh milk"], d: ["Cold Brew với sữa tươi.", "Cold Brew with fresh milk."], s: [["M", 45000], ["L", 55000]], e: "🥤", tags: ["cf", "cold", "milk", "mild"] },
      { id: 10, c: "coldbrew", n: ["Cold Brew nước dừa", "Coconut-water Cold Brew"], d: ["Cold Brew với nước dừa.", "Cold Brew with coconut water."], s: [["M", 40000], ["L", 50000]], e: "🥥", tags: ["cf", "cold", "coconut", "mild"], star: 1 },
      { id: 11, c: "signature", n: ["Sài Gòn cà phê sữa muối", "Saigon salted-milk coffee"], d: ["Cà phê 1500m quyện sữa; kem muối tự làm.", "1,500 m coffee blended with milk; house-made salted cream."], s: [["M", 40000], ["L", 50000]], e: "☕", tags: ["cf", "milk", "salty", "sweet"], star: 1, pop: 1 },
      { id: 12, c: "signature", n: ["“Uống gì cũng được”", "“Anything is fine” (surprise drink)"], d: ["Cốt trà xanh Việt Nam; mật ong hoa cà phê; cam/quýt/chanh dây… chuẩn vị theo mùa.", "Vietnamese green-tea base; coffee-blossom honey; orange/mandarin/passion fruit… seasonal."], s: [["M", 35000], ["L", 45000]], e: "🌟", tags: ["tea", "fruity", "sweet", "cold"], star: 1 },
      { id: 13, c: "soft", n: ["Dừa Bến Tre nguyên trái", "Whole Bến Tre coconut"], d: ["Size tự có (không chia S/M/L).", "Natural size (no S/M/L)."], s: [["", 25000]], e: "🥥", tags: ["coconut", "cold"] },
      { id: 14, c: "soft", n: ["Dừa dứa nguyên trái", "Whole pineapple coconut"], d: ["Đặc sản theo mùa. Size tự có.", "Seasonal specialty. Natural size."], s: [["", 30000]], e: "🥥", tags: ["coconut", "fruity", "cold"] },
      { id: 15, c: "soft", n: ["Dừa tắc mật ong", "Coconut, kumquat & honey"], d: ["Dừa tươi Bến Tre; cốt tắc; mật ong hoa cà phê.", "Fresh Bến Tre coconut; kumquat juice; coffee-blossom honey."], s: [["M", 30000], ["L", 40000]], e: "🥥", tags: ["coconut", "fruity", "cold", "sweet"] },
      { id: 16, c: "soft", n: ["Nước quýt ép", "Fresh mandarin juice"], d: ["Quýt đường Việt Nam; mật ong hoa cà phê (nếu khách cần).", "Vietnamese sugar mandarins; coffee-blossom honey on request."], s: [["M", 40000], ["L", 50000]], e: "🍊", tags: ["fruity", "cold"] },
      { id: 17, c: "soft", n: ["Nước cam ép", "Fresh orange juice"], d: ["Cam sành Việt Nam; mật ong hoa cà phê (nếu khách cần).", "Vietnamese cam sành oranges; coffee-blossom honey on request."], s: [["M", 30000], ["L", 40000]], e: "🍊", tags: ["fruity", "cold"] },
      { id: 18, c: "tea", n: ["Trà chanh/tắc mật ong", "Lemon / kumquat honey tea"], d: ["Lục trà nhài Việt Nam; nước cốt chanh/tắc; mật ong hoa cà phê.", "Vietnamese jasmine green tea; lemon or kumquat juice; coffee-blossom honey."], s: [["M", 30000], ["L", 40000]], e: "🍋", tags: ["tea", "fruity", "cold"] },
      { id: 19, c: "tea", n: ["Trà sữa nhà nấu", "House-brewed milk tea"], d: ["Trà đen; đường thốt nốt; kem béo và sữa. Chắc sẽ mập nhưng ngon và lành.", "Black tea; palm sugar; cream and milk."], s: [["M", 45000], ["L", 55000]], e: "🧋", tags: ["tea", "milk", "sweet"] },
      { id: 20, c: "tea", n: ["Trà sữa gạo rang", "Roasted-rice milk tea"], d: ["Siêu thơm mà hơi… mập.", "Very fragrant, a little indulgent."], s: [["M", 40000], ["L", 50000]], e: "🧋", tags: ["tea", "milk"] },
      { id: 21, c: "tea", n: ["Trà đường bất bại", "Invincible sugar tea"], d: ["Trà xanh lá dứa Việt Nam; đường thốt nốt. Chỉ có size L (“Ai lại uống size M”).", "Vietnamese pandan green tea; palm sugar. Only size L."], s: [["L", 25000]], e: "🍵", tags: ["tea", "sweet"] },
      { id: 22, c: "matcha", n: ["Matcha Latte", "Matcha Latte"], d: ["Matcha latte.", "Matcha latte."], s: [["M", 50000], ["L", 60000]], e: "🍵", tags: ["tea", "matcha", "milk", "mild"], pop: 1 },
      { id: 23, c: "matcha", n: ["Fresh CocoCha", "Fresh CocoCha"], d: ["Matcha dừa tươi thanh vị.", "Matcha with fresh coconut, light and clean."], s: [["M", 50000], ["L", 60000]], e: "🥥", tags: ["tea", "matcha", "coconut", "cold", "mild"] },
      { id: 24, c: "matcha", n: ["CocoCha", "CocoCha"], d: ["Matcha cốt dừa siêu ngon mà hơi mập.", "Matcha with coconut cream, very tasty and rich."], s: [["M", 55000], ["L", 65000]], e: "🍵", tags: ["tea", "matcha", "coconut", "sweet"] },
      { id: 25, c: "holicha", n: ["Hồng trà sủi bọt", "Sparkling black tea"], d: ["Hồng trà sủi bọt.", "Sparkling black tea."], s: [["M", 40000], ["L", 50000]], e: "🫧", tags: ["tea", "cold"] },
      { id: 26, c: "holicha", n: ["Hồng trà macchiato", "Black tea macchiato"], d: ["Hồng trà với lớp macchiato.", "Black tea topped with macchiato foam."], s: [["M", 45000], ["L", 55000]], e: "🍵", tags: ["tea", "milk"] },
      { id: 27, c: "crushed", n: ["Sữa chua dầm sốt nhà làm", "Crushed-ice yogurt with house sauce"], d: ["Sữa chua dầm đá với sốt nhà làm.", "Crushed-ice yogurt with house-made sauce."], s: [["M", 50000], ["L", 60000]], e: "🍨", tags: ["fruity", "cold", "sweet"] },
      { id: 28, c: "crushed", n: ["Milo đá dầm", "Crushed-ice Milo"], d: ["Hương vị tuổi thơ.", "The taste of childhood."], s: [["M", 50000], ["L", 60000]], e: "🍫", tags: ["choc", "sweet", "cold", "milk"] },
      { id: 29, c: "crushed", n: ["Caramel Macchiato", "Caramel Macchiato"], d: ["Sốt caramel; sữa tươi; macchiato… ngon lạ mà sẽ mập nha.", "Caramel sauce; fresh milk; macchiato… unusual and delicious."], s: [["M", 55000], ["L", 65000]], e: "🍮", tags: ["sweet", "milk", "cold"] },
      { id: 30, c: "breakfast", n: ["Bánh mì chả cá Việt Nam", "Vietnamese fish-cake bánh mì"], d: ["Bánh mì đặc ruột; chả cá sợi Nha Trang.", "Solid-crumb baguette; Nha Trang shredded fish cake."], s: [["", 30000]], e: "🥖", tags: [], star: 1, pop: 1 },
      { id: 31, c: "breakfast", n: ["Bánh Waffle năm châu", "Five-continents waffle"], d: ["Bột yến mạch; xúc xích Đức; phô mai mozzarella Ý.", "Oat batter; German sausage; Italian mozzarella."], s: [["", 50000]], e: "🧇", tags: [] },
      { id: 32, c: "breakfast", n: ["Combo Bữa sáng Việt", "Vietnamese breakfast combo"], d: ["Bánh mì chả cá + cà phê đen đá / sữa đá / trà tắc / chanh.", "Fish-cake bánh mì + iced black or milk coffee, or kumquat / lemon tea."], s: [["", 50000]], e: "🍱", tags: ["cf"] },
      { id: 33, c: "breakfast", n: ["Combo Bữa sáng năm châu", "Five-continents breakfast combo"], d: ["Bánh waffle + cà phê đen đá / sữa đá / trà tắc / chanh.", "Waffle + iced black or milk coffee, or kumquat / lemon tea."], s: [["", 70000]], e: "🍱", tags: ["cf"] },
      { id: 34, c: "breakfast", n: ["Combo Bữa sáng thanh mát", "Light breakfast combo"], d: ["Bánh mì chả cá + nước cam / dừa tươi.", "Fish-cake bánh mì + orange juice or fresh coconut."], s: [["", 50000]], e: "🍱", tags: ["fruity"] },
      { id: 35, c: "breakfast", n: ["Combo 2 trứng luộc", "2 boiled eggs combo"], d: ["Dùng kèm rau răm và muối tiêu chanh (nếu khách cần).", "Served with Vietnamese coriander and salt-pepper-lime on request."], s: [["", 15000]], e: "🥚", tags: [] },
      { id: 36, c: "snack", n: ["Khô gà Chị Hai làm", "Chị Hai’s dried chicken"], d: ["Gói 50gr.", "50 g pack."], s: [["50gr", 30000]], e: "🍗", tags: [] },
      { id: 37, c: "snack", n: ["Khô mực nước dừa", "Coconut-water dried squid"], d: ["Gói 50gr.", "50 g pack."], s: [["50gr", 50000]], e: "🦑", tags: [] },
      { id: 38, c: "snack", n: ["Bánh tráng mắm ruốc", "Rice paper with shrimp paste"], d: ["Giá tính theo cái.", "Priced per piece."], s: [["cái", 10000]], e: "🥠", tags: [] },
      { id: 39, c: "snack", n: ["Khoai tây sấy phô mai", "Cheese potato crisps"], d: ["Gói 100gr.", "100 g pack."], s: [["100gr", 30000]], e: "🥔", tags: [] },
      { id: 40, c: "snack", n: ["Khoai tây lát sấy mỹ vị", "Savory sliced potato crisps"], d: ["Gói 100gr.", "100 g pack."], s: [["100gr", 40000]], e: "🥔", tags: [] },
      { id: 41, c: "snack", n: ["Chuối sấy", "Dried banana"], d: ["Gói 100gr.", "100 g pack."], s: [["100gr", 30000]], e: "🍌", tags: ["sweet"] },
      { id: 42, c: "snack", n: ["Dâu tây sấy lạnh", "Freeze-dried strawberries"], d: ["Gói 100gr.", "100 g pack."], s: [["100gr", 80000]], e: "🍓", tags: ["fruity", "sweet"] },
      { id: 43, c: "snack", n: ["Xí muội táo", "Preserved apple (xí muội)"], d: ["Gói 100gr.", "100 g pack."], s: [["100gr", 25000]], e: "🍏", tags: ["fruity"] },
      { id: 44, c: "snack", n: ["Hạt hướng dương", "Sunflower seeds"], d: ["Gói 100gr.", "100 g pack."], s: [["100gr", 30000]], e: "🌻", tags: [] }
    ],

    /* ============ SÁCH (DỮ LIỆU MẪU – hãy thay bằng sách thật của quán) ============ */
    /* t = [tên sách VN, tên sách EN]   a = tác giả   d = mô tả ngắn [VN, EN] */
    BOOKS: [
      { id: 'b1',  t: ['Nhà giả kim', 'The Alchemist'], a: 'Paulo Coelho', d: ['Tiểu thuyết về hành trình của một chàng chăn cừu đi tìm kho báu và ý nghĩa của giấc mơ.', 'A novel about a shepherd boy’s journey in search of treasure and the meaning of his dream.'], tags: ['novel', 'adventure', 'philosophy'], pop: 1 },
      { id: 'b2',  t: ['Đắc nhân tâm', 'How to Win Friends and Influence People'], a: 'Dale Carnegie', d: ['Sách kỹ năng giao tiếp và ứng xử với mọi người.', 'A classic on communication and getting along with people.'], tags: ['selfhelp'], pop: 1 },
      { id: 'b3',  t: ['Tôi thấy hoa vàng trên cỏ xanh', 'I See Yellow Flowers in the Green Grass'], a: 'Nguyễn Nhật Ánh', d: ['Tiểu thuyết về tuổi thơ ở một miền quê, nhẹ nhàng và dễ đọc.', 'A gentle, easy-to-read novel about childhood in the countryside.'], tags: ['novel', 'kids', 'light'], pop: 1 },
      { id: 'b4',  t: ['Mắt biếc', 'Mắt biếc'], a: 'Nguyễn Nhật Ánh', d: ['Tiểu thuyết tình cảm về một mối tình đơn phương từ thuở nhỏ.', 'A romantic novel about a love that begins in childhood.'], tags: ['novel', 'romance'] },
      { id: 'b5',  t: ['Sapiens: Lược sử loài người', 'Sapiens: A Brief History of Humankind'], a: 'Yuval Noah Harari', d: ['Sách lịch sử và khoa học nhân văn về quá trình phát triển của loài người.', 'A book on the history and development of humankind.'], tags: ['history'] },
      { id: 'b6',  t: ['Thói quen nguyên tử', 'Atomic Habits'], a: 'James Clear', d: ['Sách phát triển bản thân về cách xây dựng thói quen tốt từ những thay đổi nhỏ.', 'A self-improvement book on building good habits through small changes.'], tags: ['selfhelp'], pop: 1 },
      { id: 'b7',  t: ['Hoàng tử bé', 'The Little Prince'], a: 'Antoine de Saint-Exupéry', d: ['Truyện ngắn giàu triết lý, người lớn và trẻ em đều đọc được.', 'A short, philosophical tale loved by both children and adults.'], tags: ['novel', 'kids', 'philosophy', 'short'] },
      { id: 'b8',  t: ['Totto-chan: Cô bé bên cửa sổ', 'Totto-chan: The Little Girl at the Window'], a: 'Tetsuko Kuroyanagi', d: ['Hồi ký tuổi thơ về một cô bé và ngôi trường đặc biệt của mình.', 'A childhood memoir about a little girl and her unusual school.'], tags: ['kids', 'memoir', 'light'] },
      { id: 'b9',  t: ['Dế Mèn phiêu lưu ký', 'Diary of a Cricket'], a: 'Tô Hoài', d: ['Truyện thiếu nhi về cuộc phiêu lưu của chú dế mèn.', 'A children’s story about the adventures of a young cricket.'], tags: ['novel', 'kids', 'adventure'] },
      { id: 'b10', t: ['Muôn kiếp nhân sinh', 'Muôn kiếp nhân sinh'], a: 'Nguyên Phong', d: ['Sách về nhân quả và những suy ngẫm về cuộc sống.', 'A book about cause and effect and reflections on life.'], tags: ['philosophy'] },
      { id: 'b11', t: ['Tuổi trẻ đáng giá bao nhiêu', 'Tuổi trẻ đáng giá bao nhiêu'], a: 'Rosie Nguyễn', d: ['Sách truyền cảm hứng cho người trẻ về học hỏi, đi và trải nghiệm.', 'An inspirational book for young people about learning, travelling and experiences.'], tags: ['travel', 'selfhelp'] },
      { id: 'b12', t: ['Cho tôi xin một vé đi tuổi thơ', 'Cho tôi xin một vé đi tuổi thơ'], a: 'Nguyễn Nhật Ánh', d: ['Truyện nhẹ nhàng, hóm hỉnh về thế giới tuổi thơ.', 'A light, humorous story about the world of childhood.'], tags: ['novel', 'kids', 'light'] }
    ],

    /* ============ THÔNG TIN QUÁN (dữ liệu mẫu từ index.html) ============ */
    INFO: {
      hours: ['Thứ 2 – Thứ 6: 7:00 – 21:00; cuối tuần: 8:00 – 22:00', 'Mon – Fri: 7:00 – 21:00; weekends: 8:00 – 22:00'],
      addr:  ['123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh', '123 Nguyễn Huệ, District 1, Ho Chi Minh City'],
      deliv: ['giao trong bán kính 5 km, miễn phí cho đơn từ 150.000₫', 'within 5 km, free for orders from 150,000₫'],
      phone: '0123 456 789',
      email: 'hello@hatcaphe.vn'
    }
  };

  /*
   * Nhãn món:  cf (có cà phê) · coconut (dừa) · salty (muối) · strong (đậm/đắng) · mild (nhẹ/dịu/êm) · sweet (ngọt) · milk (sữa/béo) · cold (lạnh) · hot (nóng)
   *            tea (trà) · matcha · choc (cacao/chocolate) · fruity (trái cây/chua nhẹ) · phin (phin truyền thống)
   * Nhãn sách: novel (tiểu thuyết/truyện) · selfhelp (kỹ năng, phát triển bản thân) · history (lịch sử, khoa học) · kids (thiếu nhi, tuổi thơ)
   *            romance (tình cảm) · philosophy (triết lý, tâm linh) · travel (du lịch, tuổi trẻ) · adventure (phiêu lưu) · light (nhẹ nhàng, dễ đọc)
   *            short (sách ngắn) · memoir (hồi ký)
   */
  /* Tính sẵn: ds = size mặc định (ưu tiên M, nếu không có thì size đầu tiên), p = giá size mặc định, minp = giá thấp nhất. Không cần sửa. */
  SHOP.MENU.forEach(function (m) {
    var d = m.s.filter(function (x) { return x[0] === 'M'; })[0] || m.s[0];
    m.ds = d[0]; m.p = d[1]; m.minp = Math.min.apply(null, m.s.map(function (x) { return x[1]; }));
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = SHOP; else root.SHOP = SHOP;
})(typeof window !== 'undefined' ? window : globalThis);
