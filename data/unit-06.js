window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u06",
  level: 1,
  title: "Business Lunch",
  vn: "Ăn trưa với khách",
  goal_vn: "Gợi ý món, gọi món, hỏi dị ứng và độ cay, và giành trả tiền một cách lịch sự.",
  sound: "r-l",
  story: {
    scene: "A bun cha restaurant in Hanoi Old Quarter. Thursday, 12:15 PM.",
    intro_vn: "David vừa đến Hà Nội và anh dẫn ông ấy đến quán bún chả quen ở phố cổ. David là người Mỹ, chưa từng ăn món Việt đúng kiểu. Hôm nay anh là chủ nhà, và có một cuộc \"chiến đấu\" nho nhỏ khi tính tiền.",
    lines: [
      { who: "You", en: "Welcome to Hanoi, David. This is my favorite restaurant.", vn: "Chào mừng anh đến Hà Nội, David. Đây là quán ăn yêu thích của tôi." },
      { who: "David", en: "It smells amazing! What do you recommend?", vn: "Mùi thơm tuyệt quá! Anh gợi ý món nào?" },
      { who: "You", en: "Try the bun cha. It's grilled pork with noodles. Very local.", vn: "Anh thử bún chả. Là thịt nướng ăn với bún. Rất đặc trưng của địa phương." },
      { who: "David", en: "Sounds great. Is it spicy? I can't eat very spicy food.", vn: "Nghe hay đấy. Có cay không? Tôi không ăn được đồ quá cay." },
      { who: "You", en: "Not really. The sauce is sweet and sour. Are you allergic to anything?", vn: "Không cay lắm. Nước chấm chua ngọt. Anh có dị ứng món gì không?" },
      { who: "David", en: "Yes, peanuts. Is that a problem?", vn: "Có, đậu phộng. Vậy có sao không?" },
      { who: "Waiter", en: "No peanuts in bun cha, sir. Would you like some spring rolls too?", vn: "Bún chả không có đậu phộng, thưa anh. Anh có muốn thêm nem rán không?" },
      { who: "David", en: "Yes, let's share some! And one iced tea, please.", vn: "Có chứ, mình ăn chung nhé! Và cho tôi một trà đá." },
      { who: "David", en: "This is delicious! Okay, I'll get the bill. It's on me.", vn: "Ngon quá! Được rồi, để tôi thanh toán. Tôi mời." },
      { who: "You", en: "No, no. You're my guest. In Vietnam, the host always pays. Rule number one!", vn: "Không, không. Anh là khách của tôi. Ở Việt Nam, chủ nhà luôn trả tiền. Quy tắc số một!" }
    ],
    quiz: [
      { q: "What is David allergic to?", vn: "David dị ứng với gì?", options: ["Pork", "Peanuts", "Noodles"], answer: 1 },
      { q: "What does {name} recommend?", vn: "Anh gợi ý món gì?", options: ["Pho", "Spring rolls only", "Bun cha"], answer: 2 },
      { q: "Who pays the bill?", vn: "Ai trả tiền?", options: ["David", "{name}", "They split it"], answer: 1 }
    ]
  },
  vocab: [
    { w: "recommend", ipa: "/ˌrekəˈmend/", pos: "v", vn: "gợi ý, giới thiệu", ex: "What do you recommend for lunch?", exvn: "Anh gợi ý món gì cho bữa trưa?" },
    { w: "order", ipa: "/ˈɔːrdər/", pos: "v", vn: "gọi món, đặt hàng", ex: "Are you ready to order?", exvn: "Anh sẵn sàng gọi món chưa?" },
    { w: "allergic", ipa: "/əˈlɜːrdʒɪk/", pos: "adj", vn: "dị ứng", ex: "I'm allergic to seafood.", exvn: "Tôi dị ứng hải sản." },
    { w: "spicy", ipa: "/ˈspaɪsi/", pos: "adj", vn: "cay", ex: "Is this dish very spicy?", exvn: "Món này có rất cay không?" },
    { w: "delicious", ipa: "/dɪˈlɪʃəs/", pos: "adj", vn: "ngon", ex: "The soup is really delicious.", exvn: "Món súp này thật sự rất ngon." },
    { w: "local", ipa: "/ˈloʊkl/", pos: "adj", vn: "địa phương", ex: "I want to try local food.", exvn: "Tôi muốn thử món ăn địa phương." },
    { w: "share", ipa: "/ʃer/", pos: "v", vn: "chia sẻ, ăn chung", ex: "Let's share a few dishes.", exvn: "Mình ăn chung vài món nhé." },
    { w: "bill", ipa: "/bɪl/", pos: "n", vn: "hóa đơn, tiền thanh toán", ex: "Can we have the bill, please?", exvn: "Cho chúng tôi xin hóa đơn." },
    { w: "treat", ipa: "/triːt/", pos: "n", vn: "bữa mời, sự đãi khách", ex: "Lunch is my treat today.", exvn: "Hôm nay bữa trưa tôi mời." },
    { w: "guest", ipa: "/ɡest/", pos: "n", vn: "khách", ex: "You are our guest today.", exvn: "Hôm nay anh là khách của chúng tôi." }
  ],
  phrases: [
    { en: "What do you recommend?", vn: "Anh gợi ý món nào?", note: "Dùng khi hỏi nhân viên hoặc chủ nhà. Khách hỏi bạn thì bạn nói: I recommend the..." },
    { en: "Are you allergic to anything?", vn: "Anh có dị ứng món gì không?", note: "Câu lịch sự và quan trọng nhất khi mời khách ăn. Hỏi trước khi gọi món." },
    { en: "Is it very spicy?", vn: "Món này có rất cay không?", note: "Muốn nhẹ: Not too spicy, please. (Đừng cay quá.)" },
    { en: "I'll have the bun cha, please.", vn: "Cho tôi món bún chả.", note: "I'll have + món ăn = gọi món. Gọn và tự nhiên hơn I want." },
    { en: "Let's share a few dishes.", vn: "Mình gọi vài món ăn chung nhé.", note: "Rất hợp với bữa ăn kiểu Việt. Mời khách nhưng không ép." },
    { en: "Please, this one is on me.", vn: "Xin anh, bữa này để tôi mời.", note: "On me = tôi trả. Nếu khách giành, nói thêm: You're my guest." }
  ],
  respond: [
    { vn: "Hỏi David có dị ứng món gì không.", accept: [["allergic", "allergy", "allergies"], ["anything", "any", "something", "food", "you"]], model: "Are you allergic to anything?" },
    { vn: "Gọi món: cho tôi một phần bún chả.", accept: [["i'll have", "i will have", "i'd like", "i would like", "can i have", "give me", "one"], ["bun cha", "bun", "cha", "char", "noodle", "noodles", "pork"]], model: "I'll have the bun cha, please." },
    { vn: "Hỏi món này có cay không.", accept: [["is it", "is this", "are they", "does it"], ["spicy", "hot", "chili", "chilli"]], model: "Is it spicy?" },
    { vn: "Giành trả tiền: Bữa này tôi mời, anh là khách.", accept: [["treat", "on me", "pay", "guest", "my bill"], ["my", "me", "you're", "you are", "i"]], model: "This is my treat. You're my guest." }
  ],
  roleplay: {
    title: "Lunch with David",
    partner: "David",
    goal_vn: "Anh đưa David đi ăn trưa ở quán bún chả. Gợi ý món, nói về độ cay, xử lý chuyện dị ứng, gọi thêm món và giành trả tiền.",
    turns: [
      { partner: "Wow, this place is busy! What's good here?", partner_vn: "Quán đông quá! Ở đây món nào ngon?", hint_vn: "Gợi ý món bún chả, nói đây là món nổi tiếng ở Hà Nội.", accept: [["recommend", "try", "bun cha", "bun", "cha", "pho", "good", "famous"]], model: "I recommend the bun cha. It's very famous in Hanoi." },
      { partner: "Sounds good. Is it spicy? I'm not good with chili.", partner_vn: "Nghe hay đấy. Có cay không? Tôi không ăn cay giỏi.", hint_vn: "Nói không cay lắm, ớt để riêng, anh ấy tự thêm được.", accept: [["not", "no", "little", "isn't", "is not", "don't", "mild"], ["spicy", "hot", "chili", "chilli", "side", "sweet", "add"]], model: "Not really. The chili is on the side, so you can add it yourself." },
      { partner: "Perfect. Oh, one thing: I'm allergic to peanuts.", partner_vn: "Tuyệt. À, còn một điều: tôi dị ứng đậu phộng.", hint_vn: "Nói không sao, anh sẽ dặn nhân viên không cho đậu phộng.", accept: [["no problem", "don't worry", "no peanuts", "i'll tell", "i will tell", "let me tell", "waiter", "okay", "ok", "sure", "of course"]], model: "No problem. I'll tell the waiter. No peanuts." },
      { partner: "Thanks! Okay, I'm ready to order. Should we share some spring rolls?", partner_vn: "Cảm ơn! Được rồi, tôi sẵn sàng gọi món. Mình ăn chung vài cái nem rán nhé?", hint_vn: "Đồng ý, nói mình gọi nem rán và hai phần bún chả.", accept: [["yes", "sure", "good", "great", "okay", "ok", "let's", "of course"], ["share", "spring", "rolls", "roll", "order", "two", "bun"]], model: "Yes, good idea. Let's order spring rolls and two bun cha." },
      { partner: "That was delicious! Okay, I'll get the bill. It's on me.", partner_vn: "Ngon quá! Được rồi, để tôi thanh toán. Tôi mời.", hint_vn: "Từ chối lịch sự: anh là khách, hôm nay anh mời.", accept: [["no", "please", "my", "let me", "i"], ["treat", "pay", "guest", "me", "bill"]], model: "No, please. You're my guest. This is my treat." }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu nhắn David: báo đã đặt bàn ở quán bún chả trưa mai, và hỏi anh ấy có dị ứng món gì không.",
    model: "Hi David, I booked a table at a bun cha restaurant for lunch tomorrow. Are you allergic to any food?",
    keywords: ["table", "book", "tomorrow", "lunch", "allergic", "allergy", "restaurant"]
  }
});
