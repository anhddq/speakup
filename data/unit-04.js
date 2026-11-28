window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u04",
  level: 1,
  title: "On the Phone",
  vn: "Gọi điện công việc",
  goal_vn: "Gọi điện cho đối tác, để lại lời nhắn, đọc số điện thoại, đánh vần tên và nhờ người ta nhắc lại.",
  sound: "word-stress",
  story: {
    scene: "Sunrise Group office, Hanoi. Thursday, 10:00 AM.",
    intro_vn: "Anh cần gặp Emma gấp về hợp đồng nên gọi sang Northstar. Nhưng người nhấc máy lại là David, và Emma đang họp. Đường dây hơi xấu nên anh phải đọc số điện thoại hai lần.",
    lines: [
      { who: "David", en: "Northstar Global, David speaking.", vn: "Northstar Global, David nghe đây." },
      { who: "You", en: "Hello David, this is {name} from Sunrise Group. Is Emma there?", vn: "Chào David, tôi là {name} từ Sunrise Group. Emma có ở đó không?" },
      { who: "David", en: "Hi {name}! Sorry, she's in a meeting. Can I take a message?", vn: "Chào {name}! Tiếc quá, chị ấy đang họp. Tôi ghi lại lời nhắn nhé?" },
      { who: "You", en: "Yes, please. Could you ask her to call me back?", vn: "Vâng, cảm ơn anh. Anh nhờ chị ấy gọi lại cho tôi được không?" },
      { who: "David", en: "Sure. What's your phone number?", vn: "Được. Số điện thoại của anh là gì?" },
      { who: "You", en: "It's zero nine one two, three four five, six seven eight.", vn: "Là không chín một hai, ba bốn năm, sáu bảy tám." },
      { who: "David", en: "Sorry, could you say that again more slowly? The line is bad.", vn: "Xin lỗi, anh nói lại chậm hơn được không? Đường dây xấu quá." },
      { who: "You", en: "Of course. Zero nine one two... three four five... six seven eight.", vn: "Tất nhiên. Không chín một hai... ba bốn năm... sáu bảy tám." },
      { who: "David", en: "Got it. Could you spell your last name? I'm terrible with names.", vn: "Rõ rồi. Anh đánh vần họ của anh được không? Tôi dở khoản nhớ tên lắm." },
      { who: "You", en: "Sure. It's D, A, N, G. Dang.", vn: "Được. Là D, A, N, G. Dang." }
    ],
    quiz: [
      { q: "Why can't Emma talk?", vn: "Vì sao Emma không nghe máy?", options: ["She is at lunch", "She is in a meeting", "She is on holiday"], answer: 1 },
      { q: "What does the director ask David to do?", vn: "Anh nhờ David làm gì?", options: ["Ask Emma to call back", "Send an email", "Book a hotel"], answer: 0 },
      { q: "Why does David ask for the number again?", vn: "Vì sao David xin nhắc lại số?", options: ["He lost his pen", "The line is bad", "He speaks Vietnamese"], answer: 1 }
    ]
  },
  vocab: [
    { w: "message", ipa: "/ˈmesɪdʒ/", pos: "n", vn: "lời nhắn, tin nhắn", ex: "Can I leave a message for Emma?", exvn: "Tôi để lại lời nhắn cho Emma được không?" },
    { w: "available", ipa: "/əˈveɪləbl/", pos: "adj", vn: "có mặt, rảnh để gặp/nói chuyện", ex: "Emma is not available right now.", exvn: "Emma hiện không rảnh." },
    { w: "call back", ipa: "/ˈkɔːl bæk/", pos: "phr", vn: "gọi lại", ex: "Please ask him to call me back.", exvn: "Nhờ anh ấy gọi lại cho tôi nhé." },
    { w: "spell", ipa: "/spel/", pos: "v", vn: "đánh vần", ex: "Could you spell your name, please?", exvn: "Anh đánh vần tên được không?" },
    { w: "repeat", ipa: "/rɪˈpiːt/", pos: "v", vn: "nhắc lại, lặp lại", ex: "Could you repeat that, please?", exvn: "Anh nhắc lại giúp tôi được không?" },
    { w: "slowly", ipa: "/ˈsloʊli/", pos: "adv", vn: "chậm, từ từ", ex: "Please speak more slowly.", exvn: "Làm ơn nói chậm hơn." },
    { w: "line", ipa: "/laɪn/", pos: "n", vn: "đường dây điện thoại", ex: "Sorry, the line is bad.", exvn: "Xin lỗi, đường dây xấu quá." },
    { w: "hold on", ipa: "/hoʊld ɑːn/", pos: "phr", vn: "chờ máy một chút", ex: "Hold on, please. I'll check.", exvn: "Xin chờ một chút. Tôi sẽ kiểm tra." },
    { w: "extension", ipa: "/ɪkˈstenʃn/", pos: "n", vn: "số máy lẻ", ex: "Emma's extension is two-one-five.", exvn: "Số máy lẻ của Emma là 215." },
    { w: "voicemail", ipa: "/ˈvɔɪsmeɪl/", pos: "n", vn: "hộp thư thoại", ex: "I left a voicemail this morning.", exvn: "Sáng nay tôi đã để lại thư thoại." }
  ],
  phrases: [
    { en: "Hello, this is {name} from Sunrise Group.", vn: "Xin chào, tôi là {name} từ Sunrise Group.", note: "Mở đầu cuộc gọi: this is + tên. Đừng nói I am khi gọi điện." },
    { en: "Could I speak to Emma, please?", vn: "Cho tôi nói chuyện với Emma được không?", note: "Khung: Could I speak to + tên? Lịch sự, dùng được mọi lúc." },
    { en: "Can I leave a message?", vn: "Tôi để lại lời nhắn được không?", note: "Dùng khi người cần gặp không có mặt. Hoặc: Can I take a message? khi anh nghe máy." },
    { en: "Could you ask her to call me back?", vn: "Anh nhờ chị ấy gọi lại cho tôi được không?", note: "Khung: ask + người + to + động từ." },
    { en: "Could you say that again, please?", vn: "Anh nói lại được không?", note: "Nghe không rõ cứ hỏi, không ai phiền cả. Thêm more slowly nếu nói nhanh." },
    { en: "How do you spell that?", vn: "Cái đó đánh vần thế nào?", note: "Dùng cho tên người, tên công ty, email. Đọc tên bằng từng chữ cái: D, A, N, G." }
  ],
  respond: [
    { vn: "Mở đầu cuộc gọi: Chào anh, tôi là Quyền Anh từ Sunrise Group.", accept: [["this is", "i'm", "i am", "my name"], ["sunrise"]], model: "Hello, this is Quyen Anh from Sunrise Group." },
    { vn: "Xin nói chuyện với Emma, lịch sự.", accept: [["could i", "can i", "may i", "i'd like", "i would like"], ["speak", "talk"], ["emma"]], model: "Could I speak to Emma, please?" },
    { vn: "Nói bạn nghe không rõ, nhờ nói chậm lại.", accept: [["sorry", "pardon", "excuse", "could you", "can you", "please"], ["slowly", "slower", "again", "repeat", "slow"]], model: "Sorry, could you speak more slowly, please?" },
    { vn: "Hỏi: Tên anh đánh vần thế nào?", accept: [["how do you", "could you", "can you"], ["spell"]], model: "How do you spell your name?" }
  ],
  roleplay: {
    title: "Calling Northstar",
    partner: "David",
    goal_vn: "Anh gọi Northstar để gặp Emma. Emma bận nên anh để lại lời nhắn, đọc số điện thoại và đánh vần tên.",
    turns: [
      { partner: "Northstar Global, David speaking. How can I help?", partner_vn: "Northstar Global, David nghe đây. Tôi giúp gì được ạ?", hint_vn: "Giới thiệu anh từ Sunrise và xin nói chuyện với Emma.", accept: [["this is", "i'm", "i am", "it's"], ["could i", "can i", "may i", "is emma", "speak", "talk"], ["emma"]], model: "Hello David, this is {name} from Sunrise. Could I speak to Emma, please?" },
      { partner: "I'm sorry, she's not available. Can I take a message?", partner_vn: "Tiếc quá, chị ấy không rảnh. Tôi ghi lại lời nhắn nhé?", hint_vn: "Đồng ý và nhờ Emma gọi lại.", accept: [["yes", "sure", "please", "okay"], ["call me back", "call back", "call me", "phone me", "ring me"]], model: "Yes, please. Could you ask her to call me back?" },
      { partner: "Of course. What's your phone number?", partner_vn: "Tất nhiên. Số điện thoại của anh là gì?", hint_vn: "Đọc số: 0912 345 678.", accept: [["zero", "oh", "nine", "0"], ["one", "two", "three", "four", "five", "six", "seven", "eight", "1", "2", "3", "4", "5", "6", "7", "8"]], model: "It's zero nine one two, three four five, six seven eight." },
      { partner: "Sorry, the line is bad. Could you say that again?", partner_vn: "Xin lỗi, đường dây xấu. Anh nói lại được không?", hint_vn: "Nói lại, và nói là sẽ nói chậm hơn.", accept: [["sure", "of course", "no problem", "sorry", "okay"], ["slowly", "slower", "again", "zero", "nine", "one", "two"]], model: "Of course. I'll say it more slowly." },
      { partner: "Got it. And how do you spell your last name?", partner_vn: "Rõ rồi. Còn họ của anh đánh vần thế nào?", hint_vn: "Đánh vần: D, A, N, G.", accept: [["d", "dee"], ["a", "ay"], ["n", "en"], ["g", "gee"]], model: "It's D, A, N, G." }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu lời nhắn gửi Emma: anh đã gọi lúc 10 giờ và nhờ chị ấy gọi lại cho anh về hợp đồng.",
    model: "Hi Emma, I called you at 10 AM. Could you please call me back about the contract?",
    keywords: ["called", "call me", "call back", "contract", "please", "could you", "message"]
  }
});
