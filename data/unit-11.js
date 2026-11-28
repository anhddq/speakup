window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u11",
  level: 2,
  title: "Solving Problems",
  vn: "Xử lý sự cố",
  goal_vn: "Xin lỗi, giải thích lý do, đưa ra giải pháp và hứa ngày giao mới khi hàng bị trễ.",
  sound: "linking",
  story: {
    scene: "Sunrise Group office, Hanoi. Thursday, 9:00 AM. A phone call.",
    intro_vn: "Lô hàng đầu tiên gửi cho Northstar đáng lẽ phải đến hôm qua, nhưng chưa thấy đâu. David gọi điện, giọng không vui. Đây là lúc anh phải xử lý khéo léo.",
    lines: [
      { who: "David", en: "Hi {name}, it's David. Our shipment hasn't arrived. It was due yesterday.", vn: "Chào {name}, David đây. Lô hàng của chúng tôi chưa đến. Nó phải đến từ hôm qua." },
      { who: "You", en: "I'm very sorry about the delay, David. Let me check with my team.", vn: "Tôi rất xin lỗi về sự chậm trễ, David. Để tôi kiểm tra với nhóm của tôi." },
      { who: "Mai", en: "The reason is that the customs papers had a mistake. The port held the shipment for two days.", vn: "Lý do là giấy tờ hải quan có một lỗi. Cảng đã giữ lô hàng hai ngày." },
      { who: "You", en: "David, the reason is a problem with the customs papers. It was our mistake.", vn: "David, lý do là giấy tờ hải quan có vấn đề. Đó là lỗi của chúng tôi." },
      { who: "David", en: "I understand, but my boss is asking me every five minutes. I'm hiding in the stairs right now.", vn: "Tôi hiểu, nhưng sếp tôi cứ năm phút lại hỏi một lần. Tôi đang trốn ở cầu thang đây." },
      { who: "You", en: "Haha, I'm sorry. Here's what we can do. We'll send half of the order by air today.", vn: "Haha, tôi xin lỗi. Đây là việc chúng tôi có thể làm. Hôm nay chúng tôi sẽ gửi một nửa đơn hàng bằng đường hàng không." },
      { who: "David", en: "That helps. But who pays for the air freight?", vn: "Vậy thì đỡ. Nhưng ai trả tiền cước hàng không?" },
      { who: "You", en: "We'll pay for it. It's our responsibility.", vn: "Chúng tôi sẽ trả. Đó là trách nhiệm của chúng tôi." },
      { who: "David", en: "Thanks. And the rest of the shipment? When will it arrive?", vn: "Cảm ơn. Còn phần còn lại của lô hàng? Khi nào đến?" },
      { who: "You", en: "It will arrive by Friday next week. I promise. I'll send you an update every day.", vn: "Hàng sẽ đến trước thứ Sáu tuần sau. Tôi hứa. Mỗi ngày tôi sẽ gửi anh một bản cập nhật." }
    ],
    quiz: [
      { q: "What is the reason for the delay?", vn: "Lý do chậm trễ là gì?", options: ["A storm", "A mistake in the customs papers", "A truck problem"], answer: 1 },
      { q: "What does the learner offer first?", vn: "Người học đề nghị gì trước tiên?", options: ["Send half by air today", "Cancel the order", "A full refund"], answer: 0 },
      { q: "When will the rest arrive?", vn: "Khi nào phần còn lại đến?", options: ["Tomorrow", "By Friday next week", "In one month"], answer: 1 }
    ]
  },
  vocab: [
    { w: "shipment", ipa: "/ˈʃɪpmənt/", pos: "n", vn: "lô hàng", ex: "The shipment is two days late.", exvn: "Lô hàng bị trễ hai ngày." },
    { w: "delay", ipa: "/dɪˈleɪ/", pos: "n", vn: "sự chậm trễ", ex: "We're sorry for the delay.", exvn: "Chúng tôi xin lỗi vì sự chậm trễ." },
    { w: "apologize", ipa: "/əˈpɑːlədʒaɪz/", pos: "v", vn: "xin lỗi", ex: "I apologize for the problem.", exvn: "Tôi xin lỗi về vấn đề này." },
    { w: "reason", ipa: "/ˈriːzn/", pos: "n", vn: "lý do", ex: "The reason is a mistake in the papers.", exvn: "Lý do là một lỗi trong giấy tờ." },
    { w: "customs", ipa: "/ˈkʌstəmz/", pos: "n", vn: "hải quan", ex: "The goods are still at customs.", exvn: "Hàng vẫn đang ở hải quan." },
    { w: "solution", ipa: "/səˈluːʃn/", pos: "n", vn: "giải pháp", ex: "I have a solution for you.", exvn: "Tôi có một giải pháp cho anh." },
    { w: "urgent", ipa: "/ˈɜːrdʒənt/", pos: "adj", vn: "khẩn cấp", ex: "This order is urgent.", exvn: "Đơn hàng này rất khẩn." },
    { w: "deliver", ipa: "/dɪˈlɪvər/", pos: "v", vn: "giao hàng", ex: "We'll deliver it on Friday.", exvn: "Chúng tôi sẽ giao hàng vào thứ Sáu." },
    { w: "update", ipa: "/ˈʌpdeɪt/", pos: "n", vn: "bản cập nhật, thông tin mới", ex: "I'll send you an update tomorrow.", exvn: "Ngày mai tôi sẽ gửi anh thông tin mới." },
    { w: "mistake", ipa: "/mɪˈsteɪk/", pos: "n", vn: "lỗi, sai sót", ex: "It was our mistake.", exvn: "Đó là lỗi của chúng tôi." }
  ],
  phrases: [
    { en: "I'm very sorry about the delay.", vn: "Tôi rất xin lỗi về sự chậm trễ.", note: "Xin lỗi trước, giải thích sau. Nói to và rõ: sorry about + vấn đề. Nối âm: sorry_about." },
    { en: "The reason is that there was a mistake.", vn: "Lý do là đã có một sai sót.", note: "The reason is that + câu. Nối âm: reason_is, was_a." },
    { en: "Let me check and call you back.", vn: "Để tôi kiểm tra rồi gọi lại cho anh.", note: "Dùng khi chưa có thông tin. Tốt hơn là đoán bừa." },
    { en: "Here's what we can do.", vn: "Đây là việc chúng tôi có thể làm.", note: "Mở đầu phần giải pháp, giọng bình tĩnh. Nối âm: what_we, can_do." },
    { en: "We'll pay for the air freight.", vn: "Chúng tôi sẽ trả cước hàng không.", note: "We'll + động từ = hứa hoặc quyết định ngay. Nối âm: pay_for_the, air_freight." },
    { en: "It will arrive by Friday. I promise.", vn: "Hàng sẽ đến trước thứ Sáu. Tôi hứa.", note: "By + ngày = chậm nhất vào ngày đó. Nối âm: arrive_by." }
  ],
  respond: [
    { vn: "Xin lỗi David vì sự chậm trễ.", accept: [["sorry", "apologize", "apologise", "apologies"], ["delay", "late", "problem", "shipment"]], model: "I'm very sorry about the delay." },
    { vn: "Nói lý do: giấy tờ hải quan có một lỗi.", accept: [["reason", "because", "problem", "there was", "there is"], ["customs", "papers", "documents"], ["mistake", "error", "problem", "wrong"]], model: "The reason is that there was a mistake in the customs papers." },
    { vn: "Đưa giải pháp: Chúng tôi sẽ gửi một nửa đơn hàng bằng đường hàng không.", accept: [["we'll", "we will", "we can", "we are going to"], ["send", "ship", "deliver"], ["half", "part"]], model: "We'll send half of the order by air." },
    { vn: "Hứa: Hàng sẽ đến trước thứ Sáu.", accept: [["arrive", "get there", "be there", "deliver", "delivered", "come"], ["friday"], ["by", "before", "on", "promise"]], model: "It will arrive by Friday. I promise." }
  ],
  roleplay: {
    title: "The delayed shipment",
    partner: "David",
    goal_vn: "David gọi điện vì lô hàng bị trễ. Anh xin lỗi, giải thích lý do, đưa giải pháp, nhận trả phí và hứa ngày giao mới.",
    turns: [
      { partner: "Hi, it's David. Our shipment isn't here yet. What's going on?", partner_vn: "Chào, David đây. Lô hàng của chúng tôi vẫn chưa đến. Chuyện gì vậy?", hint_vn: "Xin lỗi David vì sự chậm trễ.", accept: [["sorry", "apologize", "apologise", "apologies"], ["delay", "late", "problem", "shipment", "this"]], model: "I'm very sorry about the delay, David." },
      { partner: "OK, but why is it late?", partner_vn: "Được, nhưng vì sao nó trễ?", hint_vn: "Giải thích: giấy tờ hải quan có lỗi.", accept: [["reason", "because", "problem", "there was", "there is"], ["customs", "papers", "documents"], ["mistake", "error", "problem", "wrong", "held", "stopped"]], model: "The reason is that there was a mistake in the customs papers." },
      { partner: "I see. We need the goods soon. What can you do?", partner_vn: "Tôi hiểu. Chúng tôi cần hàng sớm. Anh làm được gì?", hint_vn: "Đề nghị gửi một nửa đơn hàng bằng đường hàng không hôm nay.", accept: [["half", "part", "air", "plane", "flight"], ["today", "now", "tomorrow", "send", "ship", "deliver"]], model: "Here's what we can do. We'll send half of the order by air today." },
      { partner: "That helps. Who pays for the air freight?", partner_vn: "Vậy thì đỡ. Ai trả cước hàng không?", hint_vn: "Nói chúng tôi sẽ trả.", accept: [["we'll", "we will", "we can", "we pay", "our"], ["pay", "cover", "cost", "paying", "responsibility"]], model: "We'll pay for it. It's our responsibility." },
      { partner: "Thank you. And when will the rest arrive?", partner_vn: "Cảm ơn. Còn phần còn lại khi nào đến?", hint_vn: "Hứa phần còn lại sẽ đến trước thứ Sáu tuần sau.", accept: [["arrive", "get there", "be there", "deliver", "delivered", "come", "will", "it'll"], ["friday"], ["promise", "by", "before", "next week"]], model: "It will arrive by Friday next week. I promise." }
    ]
  },
  writing: {
    task_vn: "Viết 2-3 câu email gửi David: xin lỗi vì lô hàng trễ và báo ngày giao mới là thứ Sáu.",
    model: "Dear David, I'm very sorry about the delay. The new delivery date is Friday, and I will send you an update every day.",
    keywords: ["dear", "sorry", "delay", "delivery", "friday", "update", "shipment"]
  }
});
