window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u08",
  level: 2,
  title: "Emails and Messages",
  vn: "Email và tin nhắn",
  goal_vn: "Nói chuyện về tài liệu đính kèm, hạn chót, xác nhận và xin lỗi vì trả lời muộn.",
  sound: "s-endings",
  story: {
    scene: "Sunrise Group office, Hanoi. Tuesday, 3:30 PM. A phone call, then an email.",
    intro_vn: "Sau cuộc họp, Emma gọi điện hỏi về mấy tài liệu cô ấy nhờ gửi qua email từ hôm thứ Hai. Anh chưa trả lời. Đây là lúc xin lỗi cho khéo, hẹn hạn chót rõ ràng, và nhờ Mai soạn email thật gọn.",
    lines: [
      { who: "Emma", en: "Hi {name}, it's Emma. Did you get my email from Monday?", vn: "Chào {name}, Emma đây. Anh nhận được email của tôi hôm thứ Hai chưa?" },
      { who: "You", en: "Yes, I did. I'm sorry for the late reply. I was in meetings all day.", vn: "Có, tôi nhận rồi. Xin lỗi chị vì trả lời muộn. Tôi họp cả ngày." },
      { who: "Emma", en: "No problem. I need three documents: the company profile, the price list and the contract draft.", vn: "Không sao. Tôi cần ba tài liệu: hồ sơ công ty, bảng giá và bản nháp hợp đồng." },
      { who: "You", en: "Of course. When do you need them?", vn: "Được chứ. Khi nào chị cần?" },
      { who: "Emma", en: "By Friday, please. Is that okay?", vn: "Trước thứ Sáu nhé. Được không?" },
      { who: "You", en: "Friday is fine. Mai will send them today.", vn: "Thứ Sáu thì được. Mai sẽ gửi trong hôm nay." },
      { who: "Mai", en: "Here is my draft email: \"Dear Emma, please find the documents attached. Sorry for the delay.\"", vn: "Đây là bản nháp email của em: \"Chị Emma thân mến, tài liệu em đính kèm bên dưới. Xin lỗi vì sự chậm trễ.\"" },
      { who: "You", en: "Good. Please add: \"The contract draft will be ready on Thursday.\"", vn: "Tốt. Em thêm câu này: \"Bản nháp hợp đồng sẽ sẵn sàng vào thứ Năm.\"" },
      { who: "David", en: "Message from David: Hi {name}! Emma says files are coming. Please, no 50-megabyte attachments this time!", vn: "Tin nhắn từ David: Chào {name}! Emma nói file sắp gửi tới. Làm ơn, lần này đừng gửi file đính kèm nặng 50 megabyte nhé!" },
      { who: "You", en: "Don't worry, David. They're small PDF files. I'll confirm by email.", vn: "Đừng lo, David. Chỉ là mấy file PDF nhỏ. Tôi sẽ xác nhận qua email." }
    ],
    quiz: [
      { q: "Why does {name} say sorry?", vn: "Vì sao anh xin lỗi?", options: ["He lost a file", "His reply was late", "He missed a meeting"], answer: 1 },
      { q: "When does Emma need the documents?", vn: "Emma cần tài liệu khi nào?", options: ["By Friday", "By Monday", "Next month"], answer: 0 },
      { q: "What is David worried about?", vn: "David lo điều gì?", options: ["A late contract", "Big attachments", "The price list"], answer: 1 }
    ]
  },
  vocab: [
    { w: "attachment", ipa: "/əˈtætʃmənt/", pos: "n", vn: "tệp đính kèm", ex: "The attachment is a PDF file.", exvn: "Tệp đính kèm là một file PDF." },
    { w: "deadline", ipa: "/ˈdedlaɪn/", pos: "n", vn: "hạn chót", ex: "What is the deadline for the report?", exvn: "Hạn chót nộp báo cáo là khi nào?" },
    { w: "reply", ipa: "/rɪˈplaɪ/", pos: "n", vn: "sự trả lời, thư trả lời", ex: "Thanks for your quick reply.", exvn: "Cảm ơn anh đã trả lời nhanh." },
    { w: "confirm", ipa: "/kənˈfɜːrm/", pos: "v", vn: "xác nhận", ex: "Please confirm the meeting time.", exvn: "Vui lòng xác nhận giờ họp." },
    { w: "apologize", ipa: "/əˈpɑːlədʒaɪz/", pos: "v", vn: "xin lỗi", ex: "I apologize for the mistake.", exvn: "Tôi xin lỗi vì sai sót này." },
    { w: "document", ipa: "/ˈdɑːkjumənt/", pos: "n", vn: "tài liệu, giấy tờ", ex: "I'll send you the documents today.", exvn: "Tôi sẽ gửi anh các tài liệu hôm nay." },
    { w: "forward", ipa: "/ˈfɔːrwərd/", pos: "v", vn: "chuyển tiếp (email)", ex: "I'll forward the email to Mai.", exvn: "Tôi sẽ chuyển tiếp email cho Mai." },
    { w: "urgent", ipa: "/ˈɜːrdʒənt/", pos: "adj", vn: "khẩn cấp", ex: "This request is urgent.", exvn: "Yêu cầu này rất gấp." },
    { w: "draft", ipa: "/dræft/", pos: "n", vn: "bản nháp", ex: "Here is the first draft of the contract.", exvn: "Đây là bản nháp đầu tiên của hợp đồng." },
    { w: "follow up", ipa: "/ˈfɑːloʊ ʌp/", pos: "phr", vn: "theo dõi, nhắc lại sau", ex: "I'm writing to follow up on our meeting.", exvn: "Tôi viết email để tiếp nối cuộc họp của chúng ta." }
  ],
  phrases: [
    { en: "Please find the documents attached.", vn: "Xin xem tài liệu đính kèm.", note: "Câu mẫu trong email công việc khi có file đính kèm. Trang trọng và đúng chuẩn." },
    { en: "I'm sorry for the late reply.", vn: "Xin lỗi vì tôi trả lời muộn.", note: "Mở đầu email khi đã để người ta chờ. Ngắn gọn, đừng giải thích dài." },
    { en: "Could you confirm by Friday?", vn: "Anh xác nhận trước thứ Sáu được không?", note: "Could you + động từ = nhờ lịch sự. by + ngày = chậm nhất vào ngày đó." },
    { en: "I'll send it by the end of the day.", vn: "Tôi sẽ gửi trước cuối ngày hôm nay.", note: "Hứa có hạn chót rõ ràng. Hoặc: I'll send it today." },
    { en: "I'm writing to follow up on our meeting.", vn: "Tôi viết để nối tiếp cuộc họp của chúng ta.", note: "Câu mở đầu email nhắc lại việc sau cuộc họp hoặc cuộc gọi." },
    { en: "Let me know if you have any questions.", vn: "Cho tôi biết nếu anh có câu hỏi nào.", note: "Câu kết email thân thiện, rất hay dùng." }
  ],
  respond: [
    { vn: "Xin lỗi vì trả lời muộn.", accept: [["sorry", "apologize", "apologise", "apologies"], ["late", "delay", "reply", "replying", "waiting", "long"]], model: "I'm sorry for the late reply." },
    { vn: "Nói: Tôi sẽ gửi tài liệu trước thứ Sáu.", accept: [["i'll", "i will", "i can", "i'm going to"], ["send", "email", "give", "have"], ["friday", "by friday", "before friday"]], model: "I'll send the documents by Friday." },
    { vn: "Nhờ Emma xác nhận là đã nhận được file.", accept: [["could you", "can you", "please", "would you"], ["confirm", "let me know", "tell me"]], model: "Could you confirm that you got the files?" },
    { vn: "Nói: Tài liệu được đính kèm trong email.", accept: [["attached", "attachment", "attach", "find", "see"], ["document", "documents", "file", "files", "email", "here"]], model: "Please find the documents attached." }
  ],
  roleplay: {
    title: "Follow-up call",
    partner: "Emma",
    goal_vn: "Emma gọi điện hỏi về tài liệu. Anh xin lỗi vì trả lời muộn, hẹn thời gian gửi từng tài liệu và hứa xác nhận qua email.",
    turns: [
      { partner: "Hi {name}. I'm calling about the documents. Did you receive my email?", partner_vn: "Chào {name}. Tôi gọi về các tài liệu. Anh nhận được email của tôi chưa?", hint_vn: "Nói đã nhận, và xin lỗi vì trả lời muộn.", accept: [["yes", "i did", "got", "received"], ["sorry", "apologize", "apologies", "late", "delay"]], model: "Yes, I did. I'm sorry for the late reply." },
      { partner: "No worries. Which documents can you send first?", partner_vn: "Không sao. Anh gửi được tài liệu nào trước?", hint_vn: "Nói hôm nay anh gửi hồ sơ công ty và bảng giá.", accept: [["i'll", "i will", "i can", "send", "today"], ["profile", "price", "list", "company", "document", "documents"]], model: "I'll send the company profile and the price list today." },
      { partner: "Great. And the contract draft? Our legal team needs it soon.", partner_vn: "Tuyệt. Còn bản nháp hợp đồng thì sao? Nhóm pháp lý của chúng tôi cần sớm.", hint_vn: "Nói bản nháp hợp đồng sẽ sẵn sàng vào thứ Năm.", accept: [["contract", "draft", "it", "will be ready", "ready", "send"], ["thursday", "wednesday", "friday", "tomorrow", "next week", "end of the week"]], model: "The contract draft will be ready by Thursday." },
      { partner: "Perfect. One more thing: please send the files as PDF, not Word.", partner_vn: "Hoàn hảo. Thêm một điều nữa: vui lòng gửi file dạng PDF, không phải Word.", hint_vn: "Đồng ý, nói không vấn đề, anh gửi dạng PDF.", accept: [["no problem", "sure", "of course", "okay", "ok", "yes", "pdf", "fine", "will do"]], model: "No problem. I'll send them as PDF." },
      { partner: "Thanks, {name}. Please confirm when you send them.", partner_vn: "Cảm ơn {name}. Gửi xong anh nhớ xác nhận với tôi nhé.", hint_vn: "Hứa xác nhận qua email ngay sau khi gửi.", accept: [["i'll", "i will", "sure", "of course", "okay", "ok"], ["confirm", "email", "let you know", "tell you", "message"]], model: "Of course. I'll confirm by email as soon as I send them." }
    ]
  },
  writing: {
    task_vn: "Viết email ngắn (3-4 câu) gửi Emma: xin lỗi vì trả lời muộn, báo tài liệu đính kèm, hẹn gửi bản nháp hợp đồng vào thứ Năm.",
    model: "Hi Emma, I'm sorry for the late reply. Please find the company profile and the price list attached. I will send the contract draft by Thursday. Let me know if you have any questions.",
    keywords: ["sorry", "late reply", "attached", "find", "contract", "thursday", "let me know"]
  }
});
