window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u09",
  level: 2,
  title: "Presenting Your Company",
  vn: "Giới thiệu công ty",
  goal_vn: "Giới thiệu công ty: lịch sử, số nhân viên, sản phẩm, thế mạnh, con số và trả lời câu hỏi.",
  sound: "intonation",
  story: {
    scene: "Northstar Global boardroom, Singapore. Friday, 2:00 PM.",
    intro_vn: "Hôm nay anh trình bày về Sunrise Group trước hội đồng quản trị của Northstar. Anh chuẩn bị kỹ, nhưng ông Ken, người rất cẩn thận về con số, sẽ hỏi một câu mà anh chưa có số liệu chính xác trong tay.",
    lines: [
      { who: "Emma", en: "Please welcome {name}, the director of Sunrise Group.", vn: "Xin mời {name}, giám đốc của Sunrise Group." },
      { who: "You", en: "Thank you, Emma. Good afternoon, everyone. Today I'll talk about our history, our products and our strengths.", vn: "Cảm ơn Emma. Chào buổi chiều mọi người. Hôm nay tôi sẽ nói về lịch sử, sản phẩm và thế mạnh của chúng tôi." },
      { who: "You", en: "Sunrise was founded in 2010 in Hanoi. Today we have 250 employees.", vn: "Sunrise được thành lập năm 2010 tại Hà Nội. Hiện nay chúng tôi có 250 nhân viên." },
      { who: "David", en: "Wow, 250 people. I can't even manage my team of five!", vn: "Chà, 250 người. Tôi còn quản lý nhóm năm người không nổi!" },
      { who: "You", en: "Ha, it's not easy! Our main products are coffee, tea and snacks. We sell in 20 provinces.", vn: "Ha, đúng là không dễ! Sản phẩm chính của chúng tôi là cà phê, trà và đồ ăn nhẹ. Chúng tôi bán ở 20 tỉnh." },
      { who: "You", en: "Our biggest strength is quality. Last year, our sales grew by 20 percent.", vn: "Thế mạnh lớn nhất của chúng tôi là chất lượng. Năm ngoái, doanh số tăng 20 phần trăm." },
      { who: "Ken", en: "Excuse me. Thank you for the clear presentation. What percentage of your sales is export?", vn: "Xin phép cho tôi hỏi. Cảm ơn anh về bài trình bày rõ ràng. Doanh số xuất khẩu chiếm bao nhiêu phần trăm?" },
      { who: "You", en: "Good question, Ken. About 30 percent. I don't have the exact number here, but I'll email it today.", vn: "Câu hỏi hay, ông Ken. Khoảng 30 phần trăm. Tôi không có con số chính xác ở đây, nhưng tôi sẽ gửi email trong hôm nay." },
      { who: "Ken", en: "Thank you. That is very helpful.", vn: "Cảm ơn anh. Điều đó rất hữu ích." },
      { who: "Emma", en: "Thank you, {name}. Very clear. The board has a few more questions.", vn: "Cảm ơn {name}. Rất rõ ràng. Hội đồng còn vài câu hỏi nữa." }
    ],
    quiz: [
      { q: "When was Sunrise founded?", vn: "Sunrise được thành lập khi nào?", options: ["2010", "2015", "2020"], answer: 0 },
      { q: "How many employees does Sunrise have?", vn: "Sunrise có bao nhiêu nhân viên?", options: ["25", "250", "2,500"], answer: 1 },
      { q: "What does {name} do when he doesn't know the exact number?", vn: "Khi chưa có con số chính xác, anh làm gì?", options: ["He guesses", "He says no comment", "He promises to email it"], answer: 2 }
    ]
  },
  vocab: [
    { w: "found", ipa: "/faʊnd/", pos: "v", vn: "thành lập", ex: "We founded the company in 2010.", exvn: "Chúng tôi thành lập công ty vào năm 2010." },
    { w: "employee", ipa: "/ɪmˈplɔɪiː/", pos: "n", vn: "nhân viên", ex: "We have 250 employees.", exvn: "Chúng tôi có 250 nhân viên." },
    { w: "product", ipa: "/ˈprɑːdʌkt/", pos: "n", vn: "sản phẩm", ex: "Our main product is coffee.", exvn: "Sản phẩm chính của chúng tôi là cà phê." },
    { w: "strength", ipa: "/streŋkθ/", pos: "n", vn: "thế mạnh, điểm mạnh", ex: "Our strength is quality.", exvn: "Thế mạnh của chúng tôi là chất lượng." },
    { w: "grow", ipa: "/ɡroʊ/", pos: "v", vn: "tăng trưởng, phát triển", ex: "Our sales grew last year.", exvn: "Doanh số của chúng tôi tăng trưởng năm ngoái." },
    { w: "sales", ipa: "/seɪlz/", pos: "n", vn: "doanh số", ex: "Sales are up by 20 percent.", exvn: "Doanh số tăng 20 phần trăm." },
    { w: "percent", ipa: "/pərˈsent/", pos: "n", vn: "phần trăm", ex: "About 30 percent is export.", exvn: "Khoảng 30 phần trăm là xuất khẩu." },
    { w: "export", ipa: "/ˈekspɔːrt/", pos: "n", vn: "xuất khẩu", ex: "Export is a big part of our business.", exvn: "Xuất khẩu là phần lớn trong hoạt động của chúng tôi." },
    { w: "board", ipa: "/bɔːrd/", pos: "n", vn: "hội đồng quản trị", ex: "The board meets every month.", exvn: "Hội đồng quản trị họp hằng tháng." },
    { w: "presentation", ipa: "/ˌpreznˈteɪʃn/", pos: "n", vn: "bài trình bày", ex: "Thank you for your presentation.", exvn: "Cảm ơn anh về bài trình bày." }
  ],
  phrases: [
    { en: "Today I'll talk about three things.", vn: "Hôm nay tôi sẽ nói về ba điều.", note: "Câu mở đầu rõ ràng. Nêu số lượng ý trước, người nghe dễ theo dõi." },
    { en: "We were founded in 2010.", vn: "Chúng tôi được thành lập năm 2010.", note: "Khung: We were founded in + năm. Hoặc: We started in 2010." },
    { en: "We have 250 employees.", vn: "Chúng tôi có 250 nhân viên.", note: "Số lớn đọc: two hundred and fifty. Đừng đọc từng chữ số." },
    { en: "Our sales grew by 20 percent.", vn: "Doanh số của chúng tôi tăng 20 phần trăm.", note: "grew by = tăng thêm bao nhiêu. Giảm: fell by." },
    { en: "Our biggest strength is quality.", vn: "Thế mạnh lớn nhất của chúng tôi là chất lượng.", note: "Khung: Our biggest strength is + danh từ. Dùng khi giới thiệu điểm mạnh." },
    { en: "Good question. I'll check and get back to you.", vn: "Câu hỏi hay. Tôi sẽ kiểm tra rồi trả lời lại.", note: "Khi chưa có số liệu, đừng đoán. Hứa gửi sau là cách chuyên nghiệp." }
  ],
  respond: [
    { vn: "Nói: Công ty được thành lập năm 2010.", accept: [["founded", "started", "established", "began", "opened", "set up"], ["2010", "twenty ten", "two thousand ten", "two thousand and ten"]], model: "We were founded in 2010." },
    { vn: "Nói: Chúng tôi có 250 nhân viên.", accept: [["have", "employ", "employs", "got"], ["250", "two hundred fifty", "two hundred and fifty"], ["employees", "people", "staff", "workers"]], model: "We have 250 employees." },
    { vn: "Nói: Năm ngoái doanh số tăng 20 phần trăm.", accept: [["sales", "revenue", "grew", "increased", "up"], ["20", "twenty"], ["percent", "per cent"]], model: "Our sales grew by 20 percent last year." },
    { vn: "Trả lời câu hỏi khi chưa có số chính xác: Câu hỏi hay, tôi sẽ gửi sau.", accept: [["good question", "great question", "thank you for", "thanks for"], ["send", "email", "get back", "check", "later", "exact", "don't have"]], model: "Good question. I don't have the exact number, but I'll send it later." }
  ],
  roleplay: {
    title: "Board Q&A",
    partner: "Ken",
    goal_vn: "Anh giới thiệu Sunrise trước hội đồng. Ken hỏi về lịch sử, sản phẩm, thế mạnh, doanh số và tỷ lệ xuất khẩu.",
    turns: [
      { partner: "Thank you for coming. Please tell us a little about Sunrise Group.", partner_vn: "Cảm ơn anh đã đến. Xin anh giới thiệu đôi chút về Sunrise Group.", hint_vn: "Nói công ty thành lập năm 2010 ở Hà Nội, hiện có 250 nhân viên.", accept: [["founded", "started", "established", "began", "we have", "have"], ["2010", "250", "hanoi", "employees", "people", "staff"]], model: "We were founded in 2010 in Hanoi. Today we have 250 employees." },
      { partner: "Interesting. What are your main products?", partner_vn: "Thú vị. Sản phẩm chính của anh là gì?", hint_vn: "Nói sản phẩm chính là cà phê, trà và đồ ăn nhẹ.", accept: [["coffee", "tea", "snacks", "snack", "product", "products", "main"]], model: "Our main products are coffee, tea and snacks." },
      { partner: "And what is your biggest strength compared with other companies?", partner_vn: "Và thế mạnh lớn nhất của anh so với các công ty khác là gì?", hint_vn: "Nói thế mạnh lớn nhất là chất lượng, khách hàng tin tưởng.", accept: [["strength", "biggest", "main", "best", "our", "is", "we"], ["quality", "price", "service", "customers", "trust", "team", "network", "experience"]], model: "Our biggest strength is quality. Our customers trust us." },
      { partner: "How are your sales this year?", partner_vn: "Doanh số năm nay của anh thế nào?", hint_vn: "Nói năm ngoái doanh số tăng 20 phần trăm, năm nay dự kiến tăng 15 phần trăm.", accept: [["sales", "grew", "grow", "growth", "increased", "up", "expect"], ["20", "twenty", "15", "fifteen", "percent", "per cent"]], model: "Last year our sales grew by 20 percent. This year we expect 15 percent." },
      { partner: "What percentage of your sales is export? Do you have the exact number?", partner_vn: "Xuất khẩu chiếm bao nhiêu phần trăm doanh số? Anh có con số chính xác không?", hint_vn: "Nói khoảng 30 phần trăm, chưa có số chính xác, mai sẽ gửi email.", accept: [["30", "thirty", "about", "around", "percent"], ["send", "email", "get back", "check", "tomorrow", "today", "later", "don't have", "do not have"]], model: "About 30 percent. I don't have the exact number here, but I'll email it tomorrow." }
    ]
  },
  writing: {
    task_vn: "Viết 2-3 câu giới thiệu ngắn về công ty của anh: thành lập năm nào, bao nhiêu nhân viên, sản phẩm chính.",
    model: "Sunrise Group was founded in 2010 in Hanoi. We have 250 employees. Our main products are coffee, tea and snacks.",
    keywords: ["founded", "started", "employees", "250", "products", "we have", "sunrise"]
  }
});
