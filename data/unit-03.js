window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u03",
  level: 1,
  title: "Around the Office",
  vn: "Làm quen văn phòng",
  goal_vn: "Hỏi chỗ, mượn đồ, nhờ giúp đỡ và xử lý việc nhỏ như wifi, máy in hỏng.",
  sound: "s-sh",
  story: {
    scene: "Northstar Global office, Singapore. Tuesday, 9:30 AM.",
    intro_vn: "Sáng thứ Ba, Emma dẫn anh đi tham quan văn phòng Northstar. Anh cần mượn vài thứ, xin mật khẩu wifi, và còn phải in gấp một bản hợp đồng. Chỉ có một vấn đề nhỏ: cái máy in.",
    lines: [
      { who: "Emma", en: "This is our open space. Your desk is by the window.", vn: "Đây là khu làm việc chung. Bàn của anh ở cạnh cửa sổ." },
      { who: "You", en: "Great, thank you. Where is the meeting room?", vn: "Tuyệt, cảm ơn chị. Phòng họp ở đâu vậy?" },
      { who: "Emma", en: "Down the hall, on the left. The kitchen is next to it.", vn: "Cuối hành lang, bên trái. Bếp ở ngay cạnh đó." },
      { who: "You", en: "Could I have the wifi password, please?", vn: "Chị cho tôi mật khẩu wifi được không?" },
      { who: "Emma", en: "Sure. It's Northstar twenty twenty-six. Capital N.", vn: "Được chứ. Là Northstar twenty twenty-six. N viết hoa." },
      { who: "You", en: "Thanks. Could I borrow a charger? Mine is in my bag.", vn: "Cảm ơn chị. Tôi mượn cái sạc được không? Của tôi ở trong túi." },
      { who: "Emma", en: "Of course. Here you go.", vn: "Tất nhiên. Của anh đây." },
      { who: "You", en: "I need to print this contract. Where is the printer?", vn: "Tôi cần in bản hợp đồng này. Máy in ở đâu vậy?" },
      { who: "Emma", en: "Over there, but I'm afraid it's broken today.", vn: "Ở đằng kia, nhưng tiếc là hôm nay nó hỏng rồi." },
      { who: "David", en: "It's not broken. It just hates Tuesdays!", vn: "Nó không hỏng đâu. Nó chỉ ghét thứ Ba thôi!" }
    ],
    quiz: [
      { q: "Where is the director's desk?", vn: "Bàn của anh giám đốc ở đâu?", options: ["By the window", "In the kitchen", "Next to the printer"], answer: 0 },
      { q: "What does the director borrow?", vn: "Anh mượn cái gì?", options: ["A pen", "A charger", "A laptop"], answer: 1 },
      { q: "What is wrong with the printer?", vn: "Máy in bị làm sao?", options: ["It is out of paper", "It is broken", "It is too noisy"], answer: 1 }
    ]
  },
  vocab: [
    { w: "desk", ipa: "/desk/", pos: "n", vn: "bàn làm việc", ex: "My desk is next to the window.", exvn: "Bàn của tôi ở cạnh cửa sổ." },
    { w: "meeting room", ipa: "/ˈmiːtɪŋ ruːm/", pos: "n", vn: "phòng họp", ex: "The meeting room is on the second floor.", exvn: "Phòng họp ở tầng hai." },
    { w: "printer", ipa: "/ˈprɪntər/", pos: "n", vn: "máy in", ex: "The printer is out of paper.", exvn: "Máy in hết giấy rồi." },
    { w: "password", ipa: "/ˈpæswɜːrd/", pos: "n", vn: "mật khẩu", ex: "What's the wifi password?", exvn: "Mật khẩu wifi là gì vậy?" },
    { w: "borrow", ipa: "/ˈbɑːroʊ/", pos: "v", vn: "mượn", ex: "Can I borrow your pen?", exvn: "Tôi mượn bút của chị được không?" },
    { w: "broken", ipa: "/ˈbroʊkən/", pos: "adj", vn: "hỏng, bị hư", ex: "The air conditioner is broken.", exvn: "Máy lạnh bị hỏng." },
    { w: "hallway", ipa: "/ˈhɔːlweɪ/", pos: "n", vn: "hành lang", ex: "The kitchen is down the hallway.", exvn: "Bếp ở cuối hành lang." },
    { w: "kitchen", ipa: "/ˈkɪtʃən/", pos: "n", vn: "bếp, phòng pha trà cà phê", ex: "We have coffee in the kitchen.", exvn: "Chúng tôi uống cà phê trong bếp." },
    { w: "charger", ipa: "/ˈtʃɑːrdʒər/", pos: "n", vn: "cục sạc", ex: "I forgot my phone charger.", exvn: "Tôi quên cục sạc điện thoại." },
    { w: "floor", ipa: "/flɔːr/", pos: "n", vn: "tầng", ex: "Our office is on the fifth floor.", exvn: "Văn phòng của chúng tôi ở tầng năm." }
  ],
  phrases: [
    { en: "Where is the meeting room?", vn: "Phòng họp ở đâu vậy?", note: "Khung: Where is the + nơi chốn? Dùng cho mọi chỗ: toilet, printer, kitchen." },
    { en: "Could I borrow a pen?", vn: "Tôi mượn cái bút được không?", note: "Could I + động từ? lịch sự hơn Can I. Dùng khi xin phép mượn." },
    { en: "Could you help me, please?", vn: "Bạn giúp tôi một chút được không?", note: "Câu nhờ vả chuẩn mực. Thêm please cho mềm." },
    { en: "What's the wifi password?", vn: "Mật khẩu wifi là gì vậy?", note: "Việc đầu tiên khi đến văn phòng mới." },
    { en: "I'm afraid it's broken.", vn: "Tiếc là nó bị hỏng rồi.", note: "I'm afraid = e rằng, tiếc là. Báo tin xấu một cách nhẹ nhàng." },
    { en: "Here you go.", vn: "Của bạn đây.", note: "Nói khi đưa đồ cho ai. Đáp lại: Thanks, that's great." }
  ],
  respond: [
    { vn: "Hỏi chị Emma: Phòng họp ở đâu ạ?", accept: [["where is", "where's", "where are"], ["meeting room", "meeting", "conference room"]], model: "Where is the meeting room?" },
    { vn: "Xin mật khẩu wifi lịch sự.", accept: [["could i", "can i", "what's", "what is", "may i"], ["wifi", "wi fi", "password"]], model: "Could I have the wifi password, please?" },
    { vn: "Mượn một cái bút.", accept: [["could i", "can i", "may i"], ["borrow", "use", "have"], ["pen"]], model: "Could I borrow a pen, please?" },
    { vn: "Báo: Máy in bị hỏng, anh có giúp tôi được không?", accept: [["printer"], ["broken", "not working", "doesn't work", "problem"], ["help", "could you", "can you"]], model: "The printer is broken. Could you help me, please?" }
  ],
  roleplay: {
    title: "Office tour with Emma",
    partner: "Emma",
    goal_vn: "Emma dẫn anh đi một vòng văn phòng Northstar. Anh hỏi chỗ, xin wifi, mượn đồ và nhờ giúp việc máy in.",
    turns: [
      { partner: "And this is your desk. Do you need anything?", partner_vn: "Và đây là bàn của anh. Anh cần gì không?", hint_vn: "Cảm ơn và hỏi mật khẩu wifi.", accept: [["thank", "thanks", "great"], ["wifi", "wi fi", "password", "internet"]], model: "Thanks. Could I have the wifi password, please?" },
      { partner: "Of course. It's Northstar twenty twenty-six. Anything else?", partner_vn: "Tất nhiên. Là Northstar twenty twenty-six. Còn gì nữa không?", hint_vn: "Hỏi nhà vệ sinh ở đâu.", accept: [["where is", "where's", "where are"], ["toilet", "restroom", "bathroom", "washroom"]], model: "Where is the restroom, please?" },
      { partner: "Down the hall, on your right.", partner_vn: "Cuối hành lang, bên tay phải anh.", hint_vn: "Mượn một cục sạc điện thoại.", accept: [["could i", "can i", "may i"], ["borrow", "use", "have"], ["charger", "cable"]], model: "Thanks. Could I borrow a charger?" },
      { partner: "Sure, here you go. Sorry, the printer is broken today.", partner_vn: "Được chứ, của anh đây. Tiếc là hôm nay máy in hỏng.", hint_vn: "Nói anh cần in một bản hợp đồng và nhờ Emma giúp.", accept: [["print", "contract", "document"], ["help", "could you", "can you", "what can"]], model: "I need to print a contract. Could you help me?" },
      { partner: "No problem. I'll ask IT. It will take ten minutes.", partner_vn: "Không sao. Tôi sẽ nhờ bên IT. Mất khoảng mười phút.", hint_vn: "Cảm ơn Emma và nói anh sẽ đợi ở bàn.", accept: [["thank", "thanks", "appreciate"], ["wait", "desk", "okay", "fine", "no problem"]], model: "Thank you, Emma. I'll wait at my desk." }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu email gửi bộ phận IT: máy in tầng hai bị hỏng và nhờ họ kiểm tra giúp.",
    model: "Hi IT team, the printer on the second floor is broken. Could you please check it today?",
    keywords: ["printer", "broken", "not working", "floor", "could you", "please", "check"]
  }
});
