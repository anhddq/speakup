window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u02",
  level: 1,
  title: "Small Talk",
  vn: "Chuyện phiếm giờ nghỉ",
  goal_vn: "Nói chuyện xã giao: cuối tuần, thời tiết, sở thích và nơi anh sống.",
  sound: "th",
  story: {
    scene: "Sunrise Group office, Hanoi. Coffee break, 3:00 PM.",
    intro_vn: "David từ Northstar đang ghé thăm văn phòng Sunrise ở Hà Nội. Giờ nghỉ chiều, anh, David và Mai cùng uống cà phê. Trời Hà Nội đang nóng khủng khiếp, và David có vẻ không quen.",
    lines: [
      { who: "David", en: "Hi {name}! How was your weekend?", vn: "Chào {name}! Cuối tuần của anh thế nào?" },
      { who: "You", en: "It was good, thanks. I stayed home with my family.", vn: "Cũng tốt, cảm ơn anh. Tôi ở nhà với gia đình." },
      { who: "David", en: "Nice. Mai says it's very hot in Hanoi this week.", vn: "Hay đấy. Mai bảo tuần này Hà Nội rất nóng." },
      { who: "Mai", en: "Yes, it's thirty-eight degrees today!", vn: "Vâng, hôm nay những 38 độ!" },
      { who: "David", en: "Thirty-eight? That's not weather. That's a sauna!", vn: "38 độ á? Đó không phải thời tiết. Đó là phòng xông hơi!" },
      { who: "You", en: "Ha ha. I live near the lake, so it's a little cooler.", vn: "Ha ha. Tôi sống gần hồ nên mát hơn một chút." },
      { who: "David", en: "Lucky you! Do you have any hobbies?", vn: "Anh may thật! Anh có sở thích gì không?" },
      { who: "You", en: "I like tennis and reading. What about you?", vn: "Tôi thích quần vợt và đọc sách. Còn anh thì sao?" },
      { who: "David", en: "Golf. I'm terrible, but I love it.", vn: "Gôn. Tôi chơi dở lắm, nhưng tôi mê nó." },
      { who: "Mai", en: "He lost three balls last Sunday!", vn: "Chủ nhật vừa rồi anh ấy làm mất ba quả bóng đấy!" }
    ],
    quiz: [
      { q: "How hot is it in Hanoi today?", vn: "Hôm nay Hà Nội nóng bao nhiêu?", options: ["Twenty degrees", "Thirty-eight degrees", "Forty-eight degrees"], answer: 1 },
      { q: "Where does the director live?", vn: "Anh giám đốc sống ở đâu?", options: ["Near the lake", "Near the airport", "In Singapore"], answer: 0 },
      { q: "What is David's hobby?", vn: "Sở thích của David là gì?", options: ["Tennis", "Reading", "Golf"], answer: 2 }
    ]
  },
  vocab: [
    { w: "weekend", ipa: "/ˈwiːkend/", pos: "n", vn: "cuối tuần", ex: "I stay home on the weekend.", exvn: "Tôi ở nhà vào cuối tuần." },
    { w: "weather", ipa: "/ˈweðər/", pos: "n", vn: "thời tiết", ex: "The weather is hot this week.", exvn: "Thời tiết tuần này nóng." },
    { w: "hobby", ipa: "/ˈhɑːbi/", pos: "n", vn: "sở thích", ex: "Golf is his favorite hobby.", exvn: "Gôn là sở thích yêu thích của anh ấy." },
    { w: "degree", ipa: "/dɪˈɡriː/", pos: "n", vn: "độ (nhiệt độ)", ex: "It's thirty-five degrees outside.", exvn: "Bên ngoài đang 35 độ." },
    { w: "relax", ipa: "/rɪˈlæks/", pos: "v", vn: "thư giãn", ex: "I relax with a book on Sunday.", exvn: "Tôi thư giãn với một cuốn sách vào Chủ nhật." },
    { w: "lucky", ipa: "/ˈlʌki/", pos: "adj", vn: "may mắn", ex: "You are lucky to live near the office.", exvn: "Anh may mắn vì sống gần văn phòng." },
    { w: "terrible", ipa: "/ˈterəbl/", pos: "adj", vn: "tệ, dở", ex: "The traffic is terrible this morning.", exvn: "Giao thông sáng nay tệ lắm." },
    { w: "neighborhood", ipa: "/ˈneɪbərhʊd/", pos: "n", vn: "khu phố, khu dân cư", ex: "I live in a quiet neighborhood.", exvn: "Tôi sống ở một khu phố yên tĩnh." },
    { w: "usually", ipa: "/ˈjuːʒuəli/", pos: "adv", vn: "thường thường", ex: "I usually drink coffee at three.", exvn: "Tôi thường uống cà phê lúc ba giờ." },
    { w: "break", ipa: "/breɪk/", pos: "n", vn: "giờ nghỉ", ex: "Let's talk during the coffee break.", exvn: "Mình nói chuyện trong giờ nghỉ uống cà phê nhé." }
  ],
  phrases: [
    { en: "How was your weekend?", vn: "Cuối tuần của bạn thế nào?", note: "Mở đầu thứ Hai rất tự nhiên. Trả lời: It was good / It was relaxing." },
    { en: "It's really hot today, isn't it?", vn: "Hôm nay nóng thật, phải không?", note: "Nói về thời tiết là cách phá băng an toàn nhất." },
    { en: "Do you have any hobbies?", vn: "Bạn có sở thích gì không?", note: "Hỏi sở thích để đối tác thấy gần gũi, không chỉ nói công việc." },
    { en: "I live in Hanoi, near the lake.", vn: "Tôi sống ở Hà Nội, gần hồ.", note: "Khung: I live in + thành phố / near + địa điểm." },
    { en: "What about you?", vn: "Còn bạn thì sao?", note: "Trả lời xong thì hỏi lại ngay, cuộc trò chuyện sẽ không bị ngắt." },
    { en: "Lucky you!", vn: "Bạn may thật!", note: "Phản ứng ngắn, thân thiện khi người kia kể chuyện vui." }
  ],
  respond: [
    { vn: "Hỏi David: Cuối tuần của anh thế nào?", accept: [["how was", "how is", "how's"], ["weekend"]], model: "How was your weekend?" },
    { vn: "Nói: Hôm nay trời nóng thật.", accept: [["hot", "warm"], ["today", "really", "very", "so"]], model: "It's really hot today." },
    { vn: "Nói anh sống ở Hà Nội, gần hồ.", accept: [["i live", "i'm living", "i stay"], ["hanoi", "lake", "near", "city"]], model: "I live in Hanoi, near the lake." },
    { vn: "Nói sở thích: Tôi thích quần vợt, còn anh thì sao?", accept: [["i like", "i love", "my hobby", "i enjoy"], ["what about you", "and you", "how about you", "what do you"]], model: "I like tennis. What about you?" }
  ],
  roleplay: {
    title: "Coffee break with David",
    partner: "David",
    goal_vn: "Giờ nghỉ chiều ở Hà Nội. Anh trò chuyện với David về cuối tuần, thời tiết, nơi sống và sở thích.",
    turns: [
      { partner: "Hi! Thanks for the coffee. How was your weekend?", partner_vn: "Chào anh! Cảm ơn ly cà phê. Cuối tuần của anh thế nào?", hint_vn: "Nói cuối tuần tốt, rồi hỏi lại David.", accept: [["good", "great", "nice", "fine", "relaxing", "busy"], ["what about you", "and you", "how about you", "how was yours", "how was your"]], model: "It was good, thanks. What about you?" },
      { partner: "Pretty quiet. I was in my hotel room. It's too hot to go out!", partner_vn: "Khá yên tĩnh. Tôi ở trong phòng khách sạn. Nóng quá không ra ngoài được!", hint_vn: "Nói đúng là hôm nay rất nóng.", accept: [["hot", "warm", "weather"], ["yes", "really", "very", "so", "today", "too"]], model: "Yes, it's very hot today." },
      { partner: "So, where do you live, {name}?", partner_vn: "Vậy anh sống ở đâu, {name}?", hint_vn: "Nói anh sống ở Hà Nội, gần hồ.", accept: [["i live", "i stay", "my home", "i'm living"], ["hanoi", "lake", "near", "city", "district"]], model: "I live in Hanoi, near the lake." },
      { partner: "Nice! Do you have any hobbies?", partner_vn: "Hay quá! Anh có sở thích gì không?", hint_vn: "Nói anh thích quần vợt, rồi hỏi David.", accept: [["i like", "i love", "i enjoy", "i play", "my hobby"], ["tennis", "reading", "golf", "football", "running", "swimming", "music"]], model: "I like tennis. What about you?" },
      { partner: "Golf! But Mai says I'm terrible at it.", partner_vn: "Gôn! Nhưng Mai bảo tôi chơi dở lắm.", hint_vn: "Đùa: Mình đi chơi gôn cuối tuần này nhé.", accept: [["let's", "lets", "we can", "shall we", "maybe", "why don't"], ["golf", "play", "weekend", "together", "saturday", "sunday"]], model: "Let's play golf together this weekend!" }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu gửi David sau buổi nghỉ: nói rất vui được trò chuyện và mời anh ấy chơi gôn cuối tuần.",
    model: "Hi David, it was great to talk with you today. Would you like to play golf this weekend?",
    keywords: ["great to talk", "nice to talk", "thank", "golf", "weekend", "would you like", "let's"]
  }
});
