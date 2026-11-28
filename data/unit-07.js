window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u07",
  level: 2,
  title: "In the Meeting",
  vn: "Trong cuộc họp",
  goal_vn: "Nêu ý kiến, đồng ý, không đồng ý, ngắt lời và hỏi lại cho rõ một cách lịch sự.",
  sound: "ed-endings",
  story: {
    scene: "Northstar Global meeting room, Singapore. Wednesday, 10:00 AM.",
    intro_vn: "Đây là cuộc họp dự án chung đầu tiên giữa Sunrise và Northstar. David muốn ra sản phẩm thật nhanh, còn Emma lo về thời gian kiểm tra. Anh ngồi giữa, phải biết nói thế nào để không làm ai mất lòng.",
    lines: [
      { who: "Emma", en: "Thanks for coming, everyone. Today we need to agree on the project timeline.", vn: "Cảm ơn mọi người đã đến. Hôm nay chúng ta cần thống nhất tiến độ của dự án." },
      { who: "David", en: "I think we should launch in March. The market is ready!", vn: "Tôi nghĩ ta nên ra mắt vào tháng Ba. Thị trường đã sẵn sàng!" },
      { who: "You", en: "Sorry to interrupt, David. What do you mean by \"launch\"?", vn: "Xin lỗi đã ngắt lời, David. Anh nói \"ra mắt\" nghĩa là sao?" },
      { who: "David", en: "Good question. I mean the first product in the stores.", vn: "Câu hỏi hay. Ý tôi là sản phẩm đầu tiên có mặt ở cửa hàng." },
      { who: "Emma", en: "Hmm, I'm not sure March is realistic. We need time for testing.", vn: "Hmm, tôi không chắc tháng Ba là thực tế. Chúng ta cần thời gian để kiểm tra." },
      { who: "You", en: "I see your point, Emma. But I think we can do it if we start this week.", vn: "Tôi hiểu ý chị, Emma. Nhưng tôi nghĩ ta làm được nếu bắt đầu ngay tuần này." },
      { who: "Ken", en: "Excuse me. If I understand correctly, the budget is for six months. Is that right?", vn: "Xin phép cho tôi hỏi. Nếu tôi hiểu đúng thì ngân sách là cho sáu tháng. Có đúng không?" },
      { who: "You", en: "Not exactly, Ken. It's for nine months. Let me explain.", vn: "Chưa hẳn, ông Ken. Là cho chín tháng. Để tôi giải thích." },
      { who: "David", en: "Okay, Emma is right about testing. How about April? She always saves me from myself.", vn: "Được rồi, Emma đúng về chuyện kiểm tra. Tháng Tư thì sao? Chị ấy lúc nào cũng cứu tôi khỏi chính mình." },
      { who: "You", en: "I agree. April works for me.", vn: "Tôi đồng ý. Tháng Tư với tôi là ổn." }
    ],
    quiz: [
      { q: "When does David want to launch?", vn: "David muốn ra mắt khi nào?", options: ["In March", "In April", "In June"], answer: 0 },
      { q: "Why does Emma disagree?", vn: "Vì sao Emma không đồng ý?", options: ["The budget is small", "They need time for testing", "She doesn't like David"], answer: 1 },
      { q: "Which month do they choose?", vn: "Cuối cùng họ chọn tháng nào?", options: ["March", "May", "April"], answer: 2 }
    ]
  },
  vocab: [
    { w: "opinion", ipa: "/əˈpɪnjən/", pos: "n", vn: "ý kiến, quan điểm", ex: "What's your opinion on the plan?", exvn: "Ý kiến của anh về kế hoạch này là gì?" },
    { w: "suggest", ipa: "/səɡˈdʒest/", pos: "v", vn: "đề xuất, gợi ý", ex: "I suggest we meet every Monday.", exvn: "Tôi đề xuất ta họp vào thứ Hai hằng tuần." },
    { w: "concern", ipa: "/kənˈsɜːrn/", pos: "n", vn: "mối lo ngại", ex: "My main concern is the budget.", exvn: "Mối lo chính của tôi là ngân sách." },
    { w: "clarify", ipa: "/ˈklerəfaɪ/", pos: "v", vn: "làm rõ", ex: "Can you clarify that, please?", exvn: "Anh làm rõ điều đó giúp tôi được không?" },
    { w: "budget", ipa: "/ˈbʌdʒɪt/", pos: "n", vn: "ngân sách", ex: "We need a bigger budget.", exvn: "Chúng ta cần ngân sách lớn hơn." },
    { w: "schedule", ipa: "/ˈskedʒuːl/", pos: "n", vn: "lịch trình", ex: "The schedule is very tight.", exvn: "Lịch trình rất gấp." },
    { w: "deadline", ipa: "/ˈdedlaɪn/", pos: "n", vn: "hạn chót", ex: "The deadline is next Friday.", exvn: "Hạn chót là thứ Sáu tuần sau." },
    { w: "launch", ipa: "/lɔːntʃ/", pos: "v", vn: "ra mắt, tung ra", ex: "We will launch the product in April.", exvn: "Chúng tôi sẽ ra mắt sản phẩm vào tháng Tư." },
    { w: "realistic", ipa: "/ˌriːəˈlɪstɪk/", pos: "adj", vn: "thực tế, khả thi", ex: "That plan is not realistic.", exvn: "Kế hoạch đó không thực tế." },
    { w: "make sense", ipa: "/meɪk sens/", pos: "phr", vn: "hợp lý, dễ hiểu", ex: "That makes sense to me.", exvn: "Điều đó nghe hợp lý với tôi." }
  ],
  phrases: [
    { en: "In my opinion, we should wait.", vn: "Theo tôi, chúng ta nên chờ.", note: "Nêu ý kiến lịch sự. Ngắn hơn: I think... Muốn nhẹ hơn: I feel that..." },
    { en: "I see your point, but...", vn: "Tôi hiểu ý anh, nhưng...", note: "Cách không đồng ý lịch sự nhất. Nói I see your point trước, rồi mới nói but." },
    { en: "Sorry to interrupt, but can I ask a question?", vn: "Xin lỗi đã ngắt lời, tôi hỏi một câu được không?", note: "Dùng khi muốn xen vào giữa lúc người khác đang nói. Luôn nói Sorry trước." },
    { en: "What do you mean by that?", vn: "Ý anh là gì?", note: "Hỏi làm rõ. Có thể thay bằng: Could you explain that, please?" },
    { en: "If I understand correctly, the deadline is Friday.", vn: "Nếu tôi hiểu đúng thì hạn chót là thứ Sáu.", note: "Nhắc lại để kiểm tra mình hiểu đúng chưa. Rất hay dùng trong họp." },
    { en: "That makes sense to me.", vn: "Điều đó hợp lý với tôi.", note: "Đồng ý nhẹ nhàng. Đồng ý mạnh: I totally agree." }
  ],
  respond: [
    { vn: "Nêu ý kiến: Tôi nghĩ ta nên bắt đầu ngay tuần này.", accept: [["i think", "in my opinion", "i believe", "we should", "i feel"], ["this week", "now", "start", "begin", "today"]], model: "I think we should start this week." },
    { vn: "Ngắt lời lịch sự: Xin lỗi, tôi hỏi một câu được không?", accept: [["sorry", "excuse", "pardon"], ["interrupt", "question", "ask", "say", "something", "can i", "may i", "could i"]], model: "Sorry to interrupt. Can I ask a question?" },
    { vn: "Không đồng ý lịch sự: Tôi hiểu ý anh, nhưng tôi nghĩ hơi sớm.", accept: [["i see", "i understand", "i hear", "good point", "you're right"], ["but", "however"]], model: "I see your point, but I think it's too early." },
    { vn: "Hỏi lại cho rõ: Ý anh là gì?", accept: [["what do you mean", "what does that mean", "you mean", "explain", "clarify", "repeat", "say again", "what is"]], model: "What do you mean by that?" }
  ],
  roleplay: {
    title: "Your first project meeting",
    partner: "Emma",
    goal_vn: "Anh họp với Emma về tiến độ dự án. Nêu ý kiến, hỏi lại khi chưa hiểu, không đồng ý lịch sự và đồng ý khi hợp lý.",
    turns: [
      { partner: "David wants to launch in March. What do you think, {name}?", partner_vn: "David muốn ra mắt vào tháng Ba. Anh nghĩ sao, {name}?", hint_vn: "Nêu ý kiến: tháng Ba hơi sớm, tháng Tư an toàn hơn.", accept: [["i think", "in my opinion", "i believe", "i feel", "i'm not sure", "not sure"], ["march", "early", "soon", "fast", "april", "too", "safer"]], model: "I think March is a bit early. April is safer." },
      { partner: "I agree with you. But there's a problem with the budget. Can we talk about it?", partner_vn: "Tôi đồng ý với anh. Nhưng có vấn đề về ngân sách. Chúng ta bàn về nó được không?", hint_vn: "Đồng ý và hỏi vấn đề của ngân sách là gì.", accept: [["yes", "sure", "of course", "okay", "ok", "go ahead"], ["explain", "tell me", "what", "problem", "budget", "more"]], model: "Of course. What is the problem with the budget?" },
      { partner: "The budget is for six months, not nine. We need to cut costs.", partner_vn: "Ngân sách chỉ cho sáu tháng, không phải chín. Chúng ta cần cắt giảm chi phí.", hint_vn: "Hỏi lại lịch sự: cắt giảm chi phí nghĩa là sao?", accept: [["sorry", "excuse", "pardon", "could you", "can you", "what do you mean", "what does"], ["mean", "repeat", "again", "explain", "clarify", "cut"]], model: "Sorry, what do you mean by cut costs?" },
      { partner: "I mean we spend less. For example, fewer trips to Singapore.", partner_vn: "Ý tôi là chi ít hơn. Ví dụ, đi Singapore ít hơn.", hint_vn: "Không đồng ý lịch sự: hiểu ý chị, nhưng họp trực tiếp rất quan trọng.", accept: [["i see", "i understand", "good point", "you're right", "that makes sense", "i hear"], ["but", "however"], ["meet", "meeting", "meetings", "trip", "trips", "face", "person", "important", "visit"]], model: "I see your point, but face-to-face meetings are important for us." },
      { partner: "Fair enough. How about one trip every two months, and online meetings in between?", partner_vn: "Có lý. Mỗi hai tháng đi một chuyến, giữa chừng họp online thì sao?", hint_vn: "Đồng ý với đề xuất đó.", accept: [["i agree", "agree", "sounds good", "that works", "okay", "ok", "great", "fine", "yes", "good idea", "makes sense", "sure"]], model: "I agree. That sounds good to me." }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu trong cuộc họp: nói lịch sự rằng anh hiểu ý David nhưng thấy tháng Ba quá sớm, và đề nghị bắt đầu vào tháng Tư.",
    model: "I see your point, but I think March is too early. Can we start in April?",
    keywords: ["i see your point", "but", "i think", "march", "early", "april", "can we"]
  }
});
