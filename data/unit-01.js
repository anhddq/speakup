/* =========================================================================
   SCHEMA CHO MỘT UNIT (mọi file data/unit-XX.js đều theo đúng khuôn này)
   -------------------------------------------------------------------------
   window.UNITS.push({
     id: "u01",                 // u01..u12
     level: 1,                  // 1 = Khởi động (A1-A2), 2 = Đi làm (A2-B1)
     title: "First Day",        // tên tiếng Anh ngắn
     vn: "Ngày đầu đi làm",     // tên tiếng Việt
     goal_vn: "...",            // học xong làm được gì (1 câu)
     sound: "final-t",          // id bài phát âm trọng tâm (xem js/pron-data.js)
     story: {
       scene: "...",            // bối cảnh ngắn tiếng Anh
       intro_vn: "...",         // dẫn chuyện tiếng Việt 1-2 câu, có tính kể chuyện
       lines: [ { who: "Emma", en: "...", vn: "..." } ],   // 8-10 câu. "You" = người học. {name} = tên người học
       quiz: [ { q: "...", vn: "...", options: ["..","..",".."], answer: 0 } ]  // 3 câu hỏi hiểu
     },
     vocab: [ { w, ipa, pos, vn, ex, exvn } ],   // 10 từ, IPA kiểu Mỹ, ví dụ ngắn ngữ cảnh công sở
     phrases: [ { en, vn, note } ],              // 6 mẫu câu (chunk) dùng được ngay; note = mẹo dùng tiếng Việt (ngắn)
     respond: [ { vn, accept: [[...],[...]], model } ],  // 4 câu: đề tiếng Việt -> nói tiếng Anh.
                 // accept = các NHÓM từ khóa; mỗi nhóm phải khớp ít nhất 1 lựa chọn (chữ thường, không dấu câu)
     roleplay: {
       title: "...", partner: "Emma", goal_vn: "...",
       turns: [ { partner: "...", partner_vn: "...", hint_vn: "...", accept: [[...]], model: "..." } ] // 5 lượt
     },
     writing: { task_vn: "...", model: "...", keywords: ["..."] }   // viết 1-3 câu, chấm theo từ khóa + AI nếu có
   });
   ========================================================================= */
window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u01",
  level: 1,
  title: "First Day",
  vn: "Ngày đầu gặp đối tác",
  goal_vn: "Chào hỏi, giới thiệu tên, chức vụ và công ty một cách tự tin.",
  sound: "final-consonants",
  story: {
    scene: "Northstar Global office, Singapore. Monday, 8:45 AM.",
    intro_vn: "Công ty của anh vừa ký hợp tác với tập đoàn Northstar Global. Hôm nay là buổi sáng đầu tiên anh đến văn phòng của họ ở Singapore. Người đón anh là Emma, trưởng phòng vận hành.",
    lines: [
      { who: "Emma", en: "Good morning! You must be {name}.", vn: "Chào buổi sáng! Chắc anh là {name}." },
      { who: "You", en: "Yes, that's right. Good morning.", vn: "Vâng, đúng rồi. Chào buổi sáng." },
      { who: "Emma", en: "I'm Emma Clarke, the operations manager. Welcome to Northstar.", vn: "Tôi là Emma Clarke, trưởng phòng vận hành. Chào mừng anh đến Northstar." },
      { who: "You", en: "Nice to meet you, Emma. I'm the director of Sunrise Group.", vn: "Rất vui được gặp chị, Emma. Tôi là giám đốc của Sunrise Group." },
      { who: "Emma", en: "Nice to meet you too. How was your flight?", vn: "Tôi cũng rất vui được gặp anh. Chuyến bay của anh thế nào?" },
      { who: "You", en: "It was great, thank you. A little long, but fine.", vn: "Rất tốt, cảm ơn chị. Hơi dài một chút, nhưng ổn." },
      { who: "Emma", en: "Let me introduce you to the team. This is David, our sales director.", vn: "Để tôi giới thiệu anh với cả nhóm. Đây là David, giám đốc kinh doanh của chúng tôi." },
      { who: "David", en: "Hi! Great to finally meet you in person.", vn: "Chào anh! Thật vui vì cuối cùng cũng được gặp trực tiếp." },
      { who: "You", en: "Great to meet you too, David. I've heard a lot about you.", vn: "Tôi cũng rất vui được gặp anh, David. Tôi đã nghe nói nhiều về anh." },
      { who: "David", en: "All good things, I hope! Can I get you a coffee?", vn: "Toàn chuyện tốt, tôi mong vậy! Tôi lấy cho anh ly cà phê nhé?" }
    ],
    quiz: [
      { q: "What is Emma's job?", vn: "Emma làm nghề gì?", options: ["Operations manager", "Sales director", "Receptionist"], answer: 0 },
      { q: "How was the flight?", vn: "Chuyến bay thế nào?", options: ["Terrible", "Great, but a little long", "Very short"], answer: 1 },
      { q: "What does David offer?", vn: "David mời anh cái gì?", options: ["A tea", "Lunch", "A coffee"], answer: 2 }
    ]
  },
  vocab: [
    { w: "manager", ipa: "/ˈmænɪdʒər/", pos: "n", vn: "người quản lý, trưởng phòng", ex: "She is the operations manager.", exvn: "Cô ấy là trưởng phòng vận hành." },
    { w: "director", ipa: "/dəˈrektər/", pos: "n", vn: "giám đốc", ex: "He is our sales director.", exvn: "Anh ấy là giám đốc kinh doanh của chúng tôi." },
    { w: "company", ipa: "/ˈkʌmpəni/", pos: "n", vn: "công ty", ex: "I work for a small company.", exvn: "Tôi làm cho một công ty nhỏ." },
    { w: "colleague", ipa: "/ˈkɑːliːɡ/", pos: "n", vn: "đồng nghiệp", ex: "This is my colleague, Mai.", exvn: "Đây là đồng nghiệp của tôi, Mai." },
    { w: "team", ipa: "/tiːm/", pos: "n", vn: "nhóm, đội", ex: "Let me introduce you to the team.", exvn: "Để tôi giới thiệu anh với cả nhóm." },
    { w: "introduce", ipa: "/ˌɪntrəˈduːs/", pos: "v", vn: "giới thiệu", ex: "Can I introduce myself?", exvn: "Tôi có thể tự giới thiệu không?" },
    { w: "welcome", ipa: "/ˈwelkəm/", pos: "v", vn: "chào mừng", ex: "Welcome to our office.", exvn: "Chào mừng đến văn phòng của chúng tôi." },
    { w: "flight", ipa: "/flaɪt/", pos: "n", vn: "chuyến bay", ex: "How was your flight?", exvn: "Chuyến bay của anh thế nào?" },
    { w: "in person", ipa: "/ɪn ˈpɜːrsn/", pos: "phr", vn: "gặp trực tiếp", ex: "It's nice to meet you in person.", exvn: "Thật vui được gặp anh trực tiếp." },
    { w: "partner", ipa: "/ˈpɑːrtnər/", pos: "n", vn: "đối tác", ex: "Northstar is our new partner.", exvn: "Northstar là đối tác mới của chúng tôi." }
  ],
  phrases: [
    { en: "Nice to meet you.", vn: "Rất vui được gặp bạn.", note: "Lần đầu gặp. Lần sau gặp lại thì nói: Nice to see you again." },
    { en: "I'm the director of Sunrise Group.", vn: "Tôi là giám đốc của Sunrise Group.", note: "Khung: I'm the + chức vụ + of/at + công ty." },
    { en: "Let me introduce you to my colleague.", vn: "Để tôi giới thiệu bạn với đồng nghiệp của tôi.", note: "Let me + động từ = để tôi... (lịch sự, chủ động)." },
    { en: "How was your flight?", vn: "Chuyến bay của bạn thế nào?", note: "Câu small talk mở đầu kinh điển khi đón khách." },
    { en: "Great to finally meet you in person.", vn: "Thật vui vì cuối cùng cũng gặp trực tiếp.", note: "Dùng khi trước đó chỉ email/Zoom với nhau." },
    { en: "I've heard a lot about you.", vn: "Tôi đã nghe nói nhiều về bạn.", note: "Lời khen tinh tế, tạo thiện cảm ngay." }
  ],
  respond: [
    { vn: "Chào buổi sáng và nói rất vui được gặp.", accept: [["good morning", "morning", "hello", "hi"], ["nice to meet", "great to meet", "pleased to meet", "glad to meet", "nice meeting", "pleasure"]], model: "Good morning. Nice to meet you." },
    { vn: "Giới thiệu: Tôi là giám đốc của Sunrise Group.", accept: [["i'm", "i am", "my name"], ["director"], ["sunrise"]], model: "I'm the director of Sunrise Group." },
    { vn: "Hỏi khách: Chuyến bay của anh thế nào?", accept: [["how was", "how is"], ["flight", "trip"]], model: "How was your flight?" },
    { vn: "Giới thiệu đồng nghiệp: Đây là Mai, đồng nghiệp của tôi.", accept: [["this is", "meet", "introduce"], ["mai", "my", "mae", "maybe"], ["colleague"]], model: "This is Mai, my colleague." }
  ],
  roleplay: {
    title: "Meet the client",
    partner: "David",
    goal_vn: "Anh đón David (khách hàng Mỹ) ở sảnh công ty mình tại Hà Nội. Chào, giới thiệu, hỏi chuyến bay, mời đồ uống.",
    turns: [
      { partner: "Hi there! I'm David Miller from Northstar.", partner_vn: "Chào anh! Tôi là David Miller từ Northstar.", hint_vn: "Chào lại, nói rất vui được gặp và nói tên anh.", accept: [["hi", "hello", "good morning", "good afternoon", "welcome"], ["nice to meet", "great to meet", "pleased to meet", "glad to meet", "i'm", "i am", "my name"]], model: "Hi David, nice to meet you. I'm {name}." },
      { partner: "Nice to meet you too. So, what do you do at Sunrise?", partner_vn: "Tôi cũng rất vui. Vậy anh làm gì ở Sunrise?", hint_vn: "Nói chức vụ của anh ở công ty.", accept: [["i'm", "i am", "i work"], ["director", "manager", "ceo", "founder", "head", "owner"]], model: "I'm the director of Sunrise Group." },
      { partner: "Great. It's my first time in Hanoi!", partner_vn: "Tuyệt. Đây là lần đầu tôi đến Hà Nội!", hint_vn: "Chào mừng anh ấy đến Hà Nội và hỏi chuyến bay thế nào.", accept: [["welcome", "how was", "flight", "trip"]], model: "Welcome to Hanoi! How was your flight?" },
      { partner: "Long, but okay. I'm a bit tired.", partner_vn: "Dài, nhưng ổn. Tôi hơi mệt.", hint_vn: "Mời anh ấy một ly cà phê.", accept: [["coffee", "tea", "drink", "water"]], model: "Can I get you a coffee?" },
      { partner: "Yes, please! That would be great.", partner_vn: "Vâng, cảm ơn! Thế thì tuyệt quá.", hint_vn: "Nói: Mời đi lối này. Để tôi giới thiệu anh với đội của tôi.", accept: [["this way", "follow me", "come with me", "let me introduce", "introduce you", "my team", "the team"]], model: "This way, please. Let me introduce you to my team." }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu tự giới thiệu gửi đối tác mới qua email: tên, chức vụ, công ty.",
    model: "Hi Emma, my name is Quyen Anh. I'm the director of Sunrise Group.",
    keywords: ["my name", "i'm", "director", "manager", "company", "group"]
  }
});
