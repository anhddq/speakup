window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u05",
  level: 1,
  title: "Scheduling a Meeting",
  vn: "Hẹn lịch họp",
  goal_vn: "Hẹn ngày giờ họp, hỏi lịch rảnh, đổi lịch lịch sự và nói rõ múi giờ.",
  sound: "i-ee",
  story: {
    scene: "Sunrise Group office, Hanoi. Friday, 2:00 PM. A video call with Tokyo.",
    intro_vn: "Ken Tanaka, đối tác Nhật của Northstar, muốn họp với anh tuần sau. Mai ngồi cạnh anh trong cuộc gọi video. Ken rất lịch sự và đúng giờ, nên anh phải chốt lịch thật rõ, nhất là giờ Hà Nội và giờ Tokyo lệch nhau.",
    lines: [
      { who: "Mai", en: "Ken Tanaka would like to schedule a meeting next week.", vn: "Ông Ken Tanaka muốn hẹn một cuộc họp vào tuần sau." },
      { who: "You", en: "Good morning, Ken. Are you free on Tuesday?", vn: "Chào buổi sáng, ông Ken. Thứ Ba ông có rảnh không?" },
      { who: "Ken", en: "Good morning, {name}. I'm sorry, Tuesday is difficult. I have another meeting.", vn: "Chào buổi sáng, {name}. Tiếc quá, thứ Ba hơi khó. Tôi có một cuộc họp khác." },
      { who: "You", en: "No problem. How about Wednesday at ten?", vn: "Không sao. Thứ Tư lúc mười giờ thì sao?" },
      { who: "Ken", en: "Wednesday is fine. Is that Hanoi time or Tokyo time?", vn: "Thứ Tư được. Đó là giờ Hà Nội hay giờ Tokyo?" },
      { who: "You", en: "Hanoi time. It's twelve o'clock in Tokyo.", vn: "Giờ Hà Nội. Bên Tokyo là mười hai giờ." },
      { who: "Ken", en: "Thank you. Sorry, one more thing. Could we meet at eleven instead?", vn: "Cảm ơn anh. Xin lỗi, còn một việc nữa. Mình họp lúc mười một giờ được không?" },
      { who: "You", en: "Of course. Eleven in Hanoi works for me.", vn: "Tất nhiên. Mười một giờ giờ Hà Nội được với tôi." },
      { who: "Mai", en: "I'll send the invitation. And Ken is always ten minutes early, so be ready!", vn: "Em sẽ gửi thư mời. Ông Ken lúc nào cũng đến sớm mười phút, nên anh chuẩn bị nhé!" },
      { who: "Ken", en: "I heard that, Mai. Being on time is a good habit.", vn: "Tôi nghe thấy rồi đấy, Mai. Đúng giờ là thói quen tốt mà." }
    ],
    quiz: [
      { q: "Why is Tuesday difficult for Ken?", vn: "Vì sao thứ Ba khó với ông Ken?", options: ["He has another meeting", "He is on holiday", "He is sick"], answer: 0 },
      { q: "What time do they choose in Hanoi?", vn: "Cuối cùng họ chọn mấy giờ giờ Hà Nội?", options: ["Ten o'clock", "Eleven o'clock", "Twelve o'clock"], answer: 1 },
      { q: "What will Mai do?", vn: "Mai sẽ làm gì?", options: ["Call Emma", "Book a flight", "Send the invitation"], answer: 2 }
    ]
  },
  vocab: [
    { w: "schedule", ipa: "/ˈskedʒuːl/", pos: "v", vn: "lên lịch, sắp xếp lịch", ex: "Let's schedule a meeting for Monday.", exvn: "Mình hẹn một cuộc họp vào thứ Hai nhé." },
    { w: "reschedule", ipa: "/ˌriːˈskedʒuːl/", pos: "v", vn: "dời lịch, hẹn lại", ex: "Can we reschedule the meeting?", exvn: "Mình dời cuộc họp được không?" },
    { w: "free", ipa: "/friː/", pos: "adj", vn: "rảnh, trống lịch", ex: "Are you free on Thursday?", exvn: "Thứ Năm anh có rảnh không?" },
    { w: "calendar", ipa: "/ˈkælɪndər/", pos: "n", vn: "lịch (công việc)", ex: "I'll check my calendar.", exvn: "Tôi sẽ xem lịch của mình." },
    { w: "invitation", ipa: "/ˌɪnvɪˈteɪʃn/", pos: "n", vn: "thư mời", ex: "I'll send you an invitation.", exvn: "Tôi sẽ gửi thư mời cho anh." },
    { w: "time zone", ipa: "/ˈtaɪm zoʊn/", pos: "n", vn: "múi giờ", ex: "Tokyo is in a different time zone.", exvn: "Tokyo ở múi giờ khác." },
    { w: "convenient", ipa: "/kənˈviːniənt/", pos: "adj", vn: "thuận tiện", ex: "Is ten o'clock convenient for you?", exvn: "Mười giờ có tiện cho anh không?" },
    { w: "confirm", ipa: "/kənˈfɜːrm/", pos: "v", vn: "xác nhận", ex: "Please confirm the time by email.", exvn: "Vui lòng xác nhận giờ qua email." },
    { w: "postpone", ipa: "/poʊˈspoʊn/", pos: "v", vn: "hoãn lại", ex: "We have to postpone the meeting.", exvn: "Chúng tôi phải hoãn cuộc họp." },
    { w: "instead", ipa: "/ɪnˈsted/", pos: "adv", vn: "thay vào đó", ex: "Can we meet on Friday instead?", exvn: "Mình họp vào thứ Sáu thay thế được không?" }
  ],
  phrases: [
    { en: "Are you free on Tuesday?", vn: "Thứ Ba anh có rảnh không?", note: "Hỏi lịch cơ bản nhất. Đổi ngày/giờ: free at three, free this week." },
    { en: "How about Wednesday at ten?", vn: "Thứ Tư lúc mười giờ thì sao?", note: "Đề xuất lịch: How about + ngày + at + giờ. Dùng on cho ngày, at cho giờ." },
    { en: "Is that Hanoi time or Tokyo time?", vn: "Đó là giờ Hà Nội hay giờ Tokyo?", note: "Làm việc quốc tế thì luôn hỏi múi giờ để khỏi nhầm." },
    { en: "Could we meet at eleven instead?", vn: "Mình họp lúc mười một giờ được không?", note: "Đổi lịch lịch sự: Could we + động từ + instead?" },
    { en: "I'm sorry, I can't make it on Tuesday.", vn: "Xin lỗi, thứ Ba tôi không đến được.", note: "Từ chối nhẹ nhàng. Make it = có thể tham dự. Nên kèm một đề xuất khác." },
    { en: "Let me check my calendar.", vn: "Để tôi xem lại lịch.", note: "Câu câu giờ chuyên nghiệp, đỡ phải trả lời vội." }
  ],
  respond: [
    { vn: "Hỏi Ken: Thứ Ba ông có rảnh không?", accept: [["are you", "do you"], ["free", "available"], ["tuesday"]], model: "Are you free on Tuesday?" },
    { vn: "Đề xuất: Thứ Tư lúc mười giờ thì sao?", accept: [["how about", "what about", "is"], ["wednesday"], ["ten", "10"]], model: "How about Wednesday at ten?" },
    { vn: "Hỏi: Đó là giờ Hà Nội hay giờ Tokyo?", accept: [["hanoi"], ["tokyo"], ["time", "or"]], model: "Is that Hanoi time or Tokyo time?" },
    { vn: "Xin lỗi, thứ Ba bạn không đến được, đề nghị đổi sang thứ Năm.", accept: [["sorry", "afraid", "unfortunately"], ["can't", "cannot", "can not", "not free", "busy", "difficult"], ["thursday", "instead", "reschedule", "how about"]], model: "I'm sorry, I can't make it on Tuesday. Could we meet on Thursday instead?" }
  ],
  roleplay: {
    title: "Setting a time with Ken",
    partner: "Ken",
    goal_vn: "Anh gọi video cho Ken Tanaka để hẹn họp. Ken bận một ngày, anh đề xuất ngày khác, rồi chốt giờ và múi giờ.",
    turns: [
      { partner: "Good morning, {name}. I'd like to meet next week. When are you free?", partner_vn: "Chào buổi sáng, {name}. Tôi muốn họp vào tuần sau. Khi nào anh rảnh?", hint_vn: "Nói anh rảnh thứ Ba và thứ Tư.", accept: [["free", "available", "i can"], ["tuesday", "wednesday", "monday", "thursday", "friday"]], model: "I'm free on Tuesday and Wednesday." },
      { partner: "Thank you. I'm sorry, Tuesday is difficult for me. I have a meeting.", partner_vn: "Cảm ơn anh. Xin lỗi, thứ Ba hơi khó với tôi. Tôi có một cuộc họp.", hint_vn: "Nói không sao, đề xuất thứ Tư lúc mười giờ.", accept: [["no problem", "that's okay", "that's fine", "no worries", "okay", "sure"], ["wednesday"], ["ten", "10"]], model: "No problem. How about Wednesday at ten?" },
      { partner: "Wednesday is fine. Is that Hanoi time or Tokyo time?", partner_vn: "Thứ Tư được. Là giờ Hà Nội hay giờ Tokyo?", hint_vn: "Nói là giờ Hà Nội, bên Tokyo là mười hai giờ.", accept: [["hanoi"], ["twelve", "12", "tokyo"]], model: "It's Hanoi time. It's twelve o'clock in Tokyo." },
      { partner: "I see. Sorry, could we meet at eleven instead?", partner_vn: "Tôi hiểu. Xin lỗi, mình họp lúc mười một giờ được không?", hint_vn: "Đồng ý: mười một giờ được với anh.", accept: [["yes", "sure", "of course", "no problem", "okay", "fine", "that works"], ["eleven", "11", "works", "fine", "good", "okay"]], model: "Of course. Eleven works for me." },
      { partner: "Thank you very much. Please send me the invitation.", partner_vn: "Cảm ơn anh rất nhiều. Anh gửi thư mời cho tôi nhé.", hint_vn: "Nói anh sẽ gửi thư mời ngay hôm nay.", accept: [["send", "email", "invitation", "invite"], ["today", "now", "soon", "this afternoon", "right away", "after"]], model: "I'll send the invitation today." }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu email cho Ken: xác nhận cuộc họp thứ Tư lúc 11 giờ giờ Hà Nội và hỏi ông ấy có cần gì chuẩn bị không.",
    model: "Hi Ken, I'd like to confirm our meeting on Wednesday at 11 AM Hanoi time. Do you need anything before the meeting?",
    keywords: ["confirm", "wednesday", "eleven", "hanoi time", "meeting", "do you need", "invitation"]
  }
});
